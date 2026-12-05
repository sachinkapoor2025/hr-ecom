import { GIFT_MESSAGE_OCCASION_LABELS, type ShippingAddress } from "@hr-ecom/shared";

export function GiftMessageNote({
  address,
  className = "",
}: {
  address?: Pick<ShippingAddress, "senderMessage" | "giftMessageOccasion" | "senderName"> | null;
  className?: string;
}) {
  const message = address?.senderMessage?.trim();
  if (!message) return null;
  const label = address?.giftMessageOccasion
    ? GIFT_MESSAGE_OCCASION_LABELS[address.giftMessageOccasion]
    : "Gift message";
  return (
    <p className={`text-sm text-slate-600 italic border-l-2 border-amber-300 pl-2 leading-relaxed ${className}`}>
      <span className="not-italic text-xs font-semibold uppercase tracking-wide text-slate-500 block mb-1">
        {label}
      </span>
      “{message}”
      {address?.senderName ? (
        <span className="not-italic block text-xs text-slate-500 mt-1">From {address.senderName}</span>
      ) : null}
    </p>
  );
}
