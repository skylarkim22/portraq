import { Plus } from "lucide-react";
import { Button, Input, Textarea } from "@portraq/ui";

type PortfolioHeaderProps = {
  name: string;
  memo: string;
  onNameChange: (name: string) => void;
  onMemoChange: (memo: string) => void;
  onAddAssetClick: () => void;
};

export const PortfolioHeader = ({
  name,
  memo,
  onNameChange,
  onMemoChange,
  onAddAssetClick,
}: PortfolioHeaderProps) => {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3">
      <div className="min-w-0 flex-1">
        <Input
          id="portfolio-name"
          name="portfolio-name"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder="포트폴리오 이름을 입력하세요"
          className="mb-1 h-auto border-none bg-transparent px-0 text-lg font-extrabold text-foreground shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 md:text-xl"
        />
      </div>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="shrink-0 gap-1.5"
        onClick={onAddAssetClick}
      >
        <Plus size={15} />
        종목 추가
      </Button>
      <Textarea
        id="portfolio-memo"
        name="portfolio-memo"
        aria-label="메모 (선택)"
        rows={2}
        value={memo}
        onChange={(e) => onMemoChange(e.target.value)}
        placeholder="메모 (선택)"
        className="col-span-2 field-sizing-content min-h-8 resize-none wrap-anywhere border-none bg-transparent px-0 py-1 text-sm shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
      />
    </div>
  );
};
