import { ActionChip, AssetColorBadge, Card, Input } from "@portraq/ui";
import { formatAssetTicker } from "@portraq/lib/utils";
import { useNumericTextInput } from "@/lib/useNumericTextInput";
import type { RebalancingActionRow } from "@/features/portfolio/deriveActionRows";

type RebalancingActionRowCardProps = {
  row: RebalancingActionRow;
  onQuantityChange: (ticker: string, quantity: number) => void;
};

export const RebalancingActionRowCard = ({
  row,
  onQuantityChange,
}: RebalancingActionRowCardProps) => {
  const unitPrice = (row.enteredPrice ?? row.pricePerShare).toLocaleString(
    "ko-KR",
    {
      style: "currency",
      currency: row.enteredPrice !== undefined && row.market === "US" ? "USD" : "KRW",
    },
  );
  const ratioGap = row.currentRatio - row.targetRatio;

  const quantityInput = useNumericTextInput({
    value: row.quantity,
    onChange: (value) => onQuantityChange(row.ticker, value),
    min: -Infinity,
    allowNegative: true,
  });

  return (
    <Card
      className={`flex items-center gap-2 p-2.5 sm:gap-3 sm:p-3.5 ${
        row.action === "buy"
          ? "border-buy-border bg-buy-tint"
          : row.action === "sell"
            ? "border-sell-border bg-sell-tint"
            : ""
      }`}
    >
      <div className="hidden sm:contents">
        <AssetColorBadge name={row.name} ticker={row.ticker} color={row.color} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-xs font-extrabold text-foreground sm:line-clamp-2 sm:whitespace-normal sm:text-sm">
          {row.name}{" "}
          <span className="font-medium text-muted-foreground">
            {formatAssetTicker(row.ticker, row.isCustom)}
          </span>
        </div>
        <div className="text-xs text-muted-foreground">
          주당 {unitPrice}
        </div>
        <div className="text-xs text-muted-foreground">
          현재 {row.currentShares.toFixed(1)}주 → 목표{" "}
          {row.targetShares.toFixed(1)}주
        </div>
        <div
          className={
            Math.abs(ratioGap) >= 5
              ? "text-xs font-bold text-destructive"
              : "text-xs text-muted-foreground"
          }
        >
          (괴리 {ratioGap > 0 ? "+" : ""}
          {ratioGap.toFixed(1)}%p)
        </div>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1">
        <div className="flex items-center gap-1.5">
          <ActionChip action={row.action} />
          <Input
            type="text"
            inputMode="numeric"
            aria-label={`${row.ticker} 수량`}
            value={quantityInput.text}
            onFocus={quantityInput.handleFocus}
            onChange={(e) => quantityInput.handleChange(e.target.value)}
            onBlur={quantityInput.handleBlur}
            className="h-8 w-12 px-1 text-center text-xs font-bold sm:w-16 sm:px-3"
          />
        </div>
        <div className="text-xs font-semibold text-muted-foreground">
          ≈{" "}
          {Math.round(
            Math.abs(row.quantity * row.pricePerShare),
          ).toLocaleString("ko-KR")}
          원
        </div>
      </div>
    </Card>
  );
};
