/**
 * In-memory DynamoDB fallback for local dev without Docker.
 * Enable with USE_MEMORY_DB=true.
 *
 * Table-aware: items are namespaced by TableName so the multi-table design
 * behaves correctly. Supports Put/Get/Delete/Query/Scan/Update/TransactWrite with the
 * expression patterns this codebase generates (PK/SK + GSI1..3, begins_with,
 * ScanIndexForward, Limit, SET/ADD update expressions, and Put/Update conditions).
 */
import type {
  GetCommandInput,
  PutCommandInput,
  DeleteCommandInput,
  QueryCommandInput,
  ScanCommandInput,
  UpdateCommandInput,
} from "@aws-sdk/lib-dynamodb";

type Item = Record<string, unknown>;

const tables = new Map<string, Map<string, Item>>();

function tableFor(name: string | undefined): Map<string, Item> {
  const key = name ?? "default";
  let t = tables.get(key);
  if (!t) {
    t = new Map();
    tables.set(key, t);
  }
  return t;
}

function itemKey(pk: unknown, sk: unknown): string {
  return `${pk}::${sk}`;
}

function indexAttrs(indexName?: string): { pk: string; sk: string } {
  if (!indexName) return { pk: "PK", sk: "SK" };
  return { pk: `${indexName}PK`, sk: `${indexName}SK` };
}

function matchKeyCondition(
  item: Item,
  indexName: string | undefined,
  keyCondition: string | undefined,
  values: Record<string, unknown> | undefined,
  names: Record<string, string> | undefined
): boolean {
  if (!keyCondition || !values) return true;
  const { pk, sk } = indexAttrs(indexName);
  const resolve = (placeholder: string) => values[placeholder.trim()];

  // partition key: "<pk> = :x"
  const pkMatch = keyCondition.match(/(\w+)\s*=\s*(:\w+)/);
  if (pkMatch) {
    const attr = names?.[pkMatch[1]] ?? pkMatch[1];
    const targetAttr = attr.startsWith("#") || attr === pkMatch[1] ? pk : attr;
    if (item[targetAttr] !== resolve(pkMatch[2])) return false;
  }

  // sort key conditions
  const beginsWith = keyCondition.match(/begins_with\(\s*\w*?(SK)\s*,\s*(:\w+)\s*\)/i);
  if (beginsWith) {
    if (!String(item[sk] ?? "").startsWith(String(resolve(beginsWith[2])))) return false;
  }
  const skEq = keyCondition.match(new RegExp(`${sk}\\s*=\\s*(:\\w+)`));
  if (skEq) {
    if (item[sk] !== resolve(skEq[1])) return false;
  }

  return true;
}

function stripParens(clause: string): string {
  let value = clause.trim();
  while (value.startsWith("(") && value.endsWith(")")) {
    value = value.slice(1, -1).trim();
  }
  return value;
}

function splitLogical(expression: string, operator: "AND" | "OR"): string[] {
  const parts: string[] = [];
  let depth = 0;
  let current = "";
  const token = ` ${operator} `;
  const upper = expression.toUpperCase();
  for (let i = 0; i < expression.length; i++) {
    const char = expression[i]!;
    if (char === "(") depth++;
    if (char === ")") depth--;
    if (depth === 0 && upper.startsWith(token, i)) {
      if (current.trim()) parts.push(current.trim());
      current = "";
      i += token.length - 1;
      continue;
    }
    current += char;
  }
  if (current.trim()) parts.push(current.trim());
  return parts;
}

function evalSimpleFilter(
  item: Item,
  clause: string,
  values: Record<string, unknown>,
  names: Record<string, string>
): boolean {
  const expression = stripParens(clause);
  const begins = expression.match(/begins_with\(\s*(#?\w+)\s*,\s*(:\w+)\s*\)/);
  if (begins) {
    const attr = names[begins[1]!] ?? begins[1]!;
    return String(item[attr] ?? "").startsWith(String(values[begins[2]!]));
  }
  const gt = expression.match(/(#?\w+)\s*>\s*(:\w+)/);
  if (gt) {
    const attr = names[gt[1]!] ?? gt[1]!;
    return Number(item[attr] ?? 0) > Number(values[gt[2]!]);
  }
  const eq = expression.match(/(#?\w+)\s*=\s*(:\w+)/);
  if (eq) {
    const attr = names[eq[1]!] ?? eq[1]!;
    return item[attr] === values[eq[2]!];
  }
  return true;
}

function evalFilter(
  item: Item,
  expression?: string,
  values?: Record<string, unknown>,
  names?: Record<string, string>
): boolean {
  if (!expression) return true;
  const v = values ?? {};
  const n = names ?? {};
  return splitLogical(expression, "AND").every((clause) => {
    const inner = stripParens(clause);
    const alternatives = splitLogical(inner, "OR");
    if (alternatives.length > 1) {
      return alternatives.some((part) => evalSimpleFilter(item, part, v, n));
    }
    return evalSimpleFilter(item, inner, v, n);
  });
}

function conditionMatches(
  existing: Item | undefined,
  expression: string | undefined,
  values?: Record<string, unknown>
): boolean {
  if (!expression) return true;
  const v = values ?? {};
  return splitLogical(expression, "OR").some((part) => {
    const clause = stripParens(part);
    const missing = clause.match(/^attribute_not_exists\((\w+)\)$/);
    if (missing) return !existing || existing[missing[1]!] === undefined;
    const exists = clause.match(/^attribute_exists\((\w+)\)$/);
    if (exists) return Boolean(existing && existing[exists[1]!] !== undefined);
    const ne = clause.match(/^(\w+)\s*<>\s*(:\w+)$/);
    if (ne) return existing?.[ne[1]!] !== v[ne[2]!];
    const lt = clause.match(/^(\w+)\s*<\s*(:\w+)$/);
    if (lt) return String(existing?.[lt[1]!] ?? "") < String(v[lt[2]!] ?? "");
    const eq = clause.match(/^(\w+)\s*=\s*(:\w+)$/);
    if (eq) return existing?.[eq[1]!] === v[eq[2]!];
    return false;
  });
}

function conditionalFailure(message: string): Error {
  const err = new Error(message);
  err.name = "ConditionalCheckFailedException";
  return err;
}

function splitTopLevel(input: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let current = "";
  for (const char of input) {
    if (char === "(") depth++;
    if (char === ")") depth--;
    if (char === "," && depth === 0) {
      parts.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  if (current.trim()) parts.push(current);
  return parts;
}

function applyUpdate(item: Item, input: UpdateCommandInput): Item {
  const updated = { ...item };
  const values = input.ExpressionAttributeValues ?? {};
  const names = input.ExpressionAttributeNames ?? {};
  const expr = input.UpdateExpression ?? "";

  const resolveName = (raw: string) => names[raw.trim()] ?? raw.trim();
  const resolveOperand = (raw: string): unknown => {
    const token = raw.trim();
    if (token.startsWith(":")) return values[token];
    const listAppend = token.match(/^list_append\((.+),(.+)\)$/);
    if (listAppend) {
      const a = resolveOperand(listAppend[1]) as unknown[] | undefined;
      const b = resolveOperand(listAppend[2]) as unknown[] | undefined;
      return [...(a ?? []), ...(b ?? [])];
    }
    const ifNotExists = token.match(/^if_not_exists\((.+),(.+)\)$/);
    if (ifNotExists) {
      const attr = resolveName(ifNotExists[1]);
      return updated[attr] ?? resolveOperand(ifNotExists[2]);
    }
    return updated[resolveName(token)];
  };

  const setMatch = expr.match(/SET\s+(.+?)(?:\s+ADD\s+|\s+REMOVE\s+|$)/is);
  if (setMatch) {
    for (const assignment of splitTopLevel(setMatch[1])) {
      const [lhs, rhs] = assignment.split("=");
      if (!lhs || rhs === undefined) continue;
      updated[resolveName(lhs)] = resolveOperand(rhs);
    }
  }

  const addMatch = expr.match(/ADD\s+(.+?)(?:\s+SET\s+|\s+REMOVE\s+|$)/is);
  if (addMatch) {
    for (const clause of splitTopLevel(addMatch[1])) {
      const tokens = clause.trim().split(/\s+/);
      if (tokens.length < 2) continue;
      const attr = resolveName(tokens[0]);
      const delta = Number(values[tokens[1]] ?? 0);
      updated[attr] = Number(updated[attr] ?? 0) + delta;
    }
  }

  return updated;
}

export const memoryStore = {
  send: async (command: { input: unknown; constructor: { name: string } }) => {
    const name = command.constructor.name;
    const input = command.input as Record<string, unknown> & { TableName?: string };
    const store = tableFor(input.TableName);

    if (name === "PutCommand") {
      const put = input as PutCommandInput;
      const { Item } = put;
      if (Item) {
        const key = itemKey(Item.PK, Item.SK);
        const existing = store.get(key);
        if (!conditionMatches(existing, put.ConditionExpression, put.ExpressionAttributeValues)) {
          throw conditionalFailure("The conditional request failed");
        }
        store.set(key, { ...Item });
      }
      return {};
    }

    if (name === "GetCommand") {
      const { Key } = input as GetCommandInput;
      if (!Key) return { Item: undefined };
      const item = store.get(itemKey(Key.PK, Key.SK));
      return { Item: item ? { ...item } : undefined };
    }

    if (name === "DeleteCommand") {
      const { Key } = input as DeleteCommandInput;
      if (Key) store.delete(itemKey(Key.PK, Key.SK));
      return {};
    }

    if (name === "QueryCommand") {
      const q = input as QueryCommandInput;
      let items = [...store.values()];
      items = items.filter((item) =>
        matchKeyCondition(
          item,
          q.IndexName,
          q.KeyConditionExpression,
          q.ExpressionAttributeValues,
          q.ExpressionAttributeNames
        )
      );
      items = items.filter((item) =>
        evalFilter(item, q.FilterExpression, q.ExpressionAttributeValues, q.ExpressionAttributeNames)
      );
      const { sk } = indexAttrs(q.IndexName);
      items.sort((a, b) => String(a[sk] ?? "").localeCompare(String(b[sk] ?? "")));
      if (q.ScanIndexForward === false) items.reverse();
      if (q.Limit) items = items.slice(0, q.Limit);
      return { Items: items };
    }

    if (name === "ScanCommand") {
      const s = input as ScanCommandInput;
      let items = [...store.values()];
      items = items.filter((item) =>
        evalFilter(item, s.FilterExpression, s.ExpressionAttributeValues, s.ExpressionAttributeNames)
      );
      if (s.Limit) items = items.slice(0, s.Limit);
      return { Items: items };
    }

    if (name === "UpdateCommand") {
      const u = input as UpdateCommandInput;
      if (!u.Key) return {};
      const key = itemKey(u.Key.PK, u.Key.SK);
      const existing = store.get(key);
      if (!conditionMatches(existing, u.ConditionExpression, u.ExpressionAttributeValues)) {
        throw conditionalFailure("The conditional request failed");
      }
      const updated = applyUpdate(existing ?? { PK: u.Key.PK, SK: u.Key.SK }, u);
      store.set(key, updated);
      return { Attributes: updated };
    }

    if (name === "TransactWriteCommand") {
      const transactItems = (input.TransactItems ?? []) as Array<{
        Put?: {
          TableName?: string;
          Item?: Item;
          ConditionExpression?: string;
          ExpressionAttributeValues?: Record<string, unknown>;
        };
        Update?: UpdateCommandInput;
        Delete?: { TableName?: string; Key?: Item };
      }>;

      for (const tx of transactItems) {
        if (tx.Put?.Item) {
          const t = tableFor(tx.Put.TableName);
          const existing = t.get(itemKey(tx.Put.Item.PK, tx.Put.Item.SK));
          if (
            !conditionMatches(existing, tx.Put.ConditionExpression, tx.Put.ExpressionAttributeValues)
          ) {
            const err = new Error("Transaction cancelled, please refer cancellation reasons");
            err.name = "TransactionCanceledException";
            throw err;
          }
        }
        if (tx.Update?.Key) {
          const t = tableFor(tx.Update.TableName);
          const existing = t.get(itemKey(tx.Update.Key.PK, tx.Update.Key.SK));
          if (
            !conditionMatches(existing, tx.Update.ConditionExpression, tx.Update.ExpressionAttributeValues)
          ) {
            const err = new Error("Transaction cancelled, please refer cancellation reasons");
            err.name = "TransactionCanceledException";
            throw err;
          }
        }
      }

      for (const tx of transactItems) {
        if (tx.Put?.Item) {
          const t = tableFor(tx.Put.TableName);
          t.set(itemKey(tx.Put.Item.PK, tx.Put.Item.SK), { ...tx.Put.Item });
        }
        if (tx.Update?.Key) {
          const t = tableFor(tx.Update.TableName);
          const key = itemKey(tx.Update.Key.PK, tx.Update.Key.SK);
          const existing = t.get(key) ?? { PK: tx.Update.Key.PK, SK: tx.Update.Key.SK };
          t.set(key, applyUpdate(existing, tx.Update));
        }
        if (tx.Delete?.Key) {
          const t = tableFor(tx.Delete.TableName);
          t.delete(itemKey(tx.Delete.Key.PK, tx.Delete.Key.SK));
        }
      }
      return {};
    }

    if (name === "BatchWriteCommand") {
      const requestItems = (input.RequestItems ?? {}) as Record<
        string,
        Array<{ PutRequest?: { Item?: Item }; DeleteRequest?: { Key?: Item } }>
      >;
      for (const [tableName, ops] of Object.entries(requestItems)) {
        const t = tableFor(tableName);
        for (const op of ops ?? []) {
          if (op.PutRequest?.Item) {
            const item = op.PutRequest.Item;
            t.set(itemKey(item.PK, item.SK), { ...item });
          }
          if (op.DeleteRequest?.Key) {
            const key = op.DeleteRequest.Key;
            t.delete(itemKey(key.PK, key.SK));
          }
        }
      }
      return { UnprocessedItems: {} };
    }

    return {};
  },
};

export function clearMemoryStore() {
  tables.clear();
}

export function getMemoryStoreSize() {
  let total = 0;
  for (const t of tables.values()) total += t.size;
  return total;
}
