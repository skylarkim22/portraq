"use client";

import { memo } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Plus, Trash2 } from "lucide-react";
import { AssetColorBadge, Card, Input } from "@portraq/ui";
import type { PortfolioAsset } from "@portraq/lib/types";
import { formatAssetTicker } from "@portraq/lib/utils";
import { useNumericTextInput } from "@/lib/useNumericTextInput";

type AssetRowProps = {
  asset: PortfolioAsset;
  onRatioChange: (ticker: string, ratio: number) => void;
  onRemove: (ticker: string) => void;
  onFillSlot: (ticker: string) => void;
};

export const AssetRow = memo(({ asset, onRatioChange, onRemove, onFillSlot }: AssetRowProps) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: asset.ticker });

  const assetName = asset.name ?? asset.ticker;

  const ratioInput = useNumericTextInput({
    value: asset.ratio,
    onChange: (ratio) => onRatioChange(asset.ticker, ratio),
    min: 0,
    max: 100,
    decimalPlaces: 2,
  });

  return (
    <Card
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`p-3.5 ${isDragging ? "opacity-40 border-primary" : ""}`}
    >
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 sm:gap-3">
        <button
          type="button"
          aria-label="순서 변경"
          className="shrink-0 cursor-grab text-muted-foreground touch-none"
          {...attributes}
          {...listeners}
        >
          <GripVertical size={18} />
        </button>

        {asset.isSlot ? (
          <button
            type="button"
            onClick={() => onFillSlot(asset.ticker)}
            className="flex min-w-0 items-center gap-2 rounded-lg border border-dashed border-input py-1.5 pl-1 pr-2 text-left text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Plus size={16} className="shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="wrap-anywhere text-[13px] font-semibold">
                클릭해서 종목을 추가하세요
              </div>
              {asset.name && (
                <div className="wrap-anywhere text-[11px] text-muted-foreground/80">
                  {asset.name}
                </div>
              )}
            </div>
          </button>
        ) : (
          <div className="flex min-w-0 items-center gap-3">
            <div className="hidden sm:contents">
              <AssetColorBadge name={asset.name} ticker={asset.ticker} color={asset.color} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="truncate text-xs font-extrabold text-foreground sm:whitespace-normal sm:wrap-anywhere sm:text-[15px]">
                {assetName}
              </div>
              <div className="wrap-anywhere text-xs text-muted-foreground">
                {formatAssetTicker(asset.ticker, asset.isCustom)} · {asset.market ?? "KR"}
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center gap-1 sm:gap-3">
          <div className="flex shrink-0 items-center gap-1">
            <Input
              aria-label={`${assetName} 비중`}
              type="text"
              inputMode="decimal"
              value={ratioInput.text}
              onFocus={ratioInput.handleFocus}
              onChange={(e) => ratioInput.handleChange(e.target.value)}
              onBlur={ratioInput.handleBlur}
              className="h-9 w-12 border-[#c7d5fd] bg-[#f0f4ff] px-1 text-center text-xs font-extrabold text-primary sm:w-16 sm:px-3 sm:text-[15px]"
            />
            <span className="text-sm font-bold text-muted-foreground">%</span>
          </div>

          <button
            type="button"
            aria-label="종목 삭제"
            onClick={() => onRemove(asset.ticker)}
            className="shrink-0 rounded-md p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </Card>
  );
});
AssetRow.displayName = "AssetRow";
