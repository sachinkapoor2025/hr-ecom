import { readFileSync } from "node:fs";

const credentials = JSON.parse(readFileSync(process.argv[2], "utf8")).Credentials;

function shellQuote(value) {
  return `'${String(value).replace(/'/g, `'\\''`)}'`;
}

process.stdout.write(`export AWS_ACCESS_KEY_ID=${shellQuote(credentials.AccessKeyId)}\n`);
process.stdout.write(`export AWS_SECRET_ACCESS_KEY=${shellQuote(credentials.SecretAccessKey)}\n`);
process.stdout.write(`export AWS_SESSION_TOKEN=${shellQuote(credentials.SessionToken)}\n`);
