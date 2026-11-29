import { AssetColorBadge, Card, Input } from "@portraq/ui";
import type { PortfolioAsset } from "@portraq/lib/types";
import { formatAssetTicker } from "@portraq/lib/utils";
import { useNumericTextInput } from "@/lib/useNumericTextInput";

type RebalancingHoldingsRowProps = {
  asset: PortfolioAsset;
  shares: number;
  onSharesChange: (ticker: string, shares: number) => void;
};

export const RebalancingHoldingsRow = ({
  asset,
  shares,
  onSharesChange,
}: RebalancingHoldingsRowProps) => {
  const sharesInput = useNumericTextInput({
    value: shares,
    onChange: (value) => onSharesChange(asset.ticker, value),
    min: 0,
  });

  return (
    <Card className="flex items-center gap-2 border-none bg-muted/40 p-2.5 sm:gap-3 sm:p-3.5">
      <div className="hidden sm:contents">
        <AssetColorBadge name={asset.name} ticker={asset.ticker} color={asset.color} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-xs font-extrabold text-foreground sm:line-clamp-2 sm:whitespace-normal sm:text-sm">
          {asset.name ?? asset.ticker}
        </div>
        <div className="truncate text-xs text-muted-foreground">
          {formatAssetTicker(asset.ticker, asset.isCustom)} · 목표 {asset.ratio}%
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Input
          type="text"
          inputMode="numeric"
          aria-label={`${asset.ticker} 보유 주수`}
          value={sharesInput.text}
          onFocus={sharesInput.handleFocus}
          onChange={(e) => sharesInput.handleChange(e.target.value)}
          onBlur={sharesInput.handleBlur}
          className="h-9 w-14 px-1 text-center text-xs sm:w-20 sm:px-3 sm:text-base md:text-sm"
        />
        <span className="text-sm font-semibold text-muted-foreground">
          주
        </span>
      </div>
    </Card>
  );
};
