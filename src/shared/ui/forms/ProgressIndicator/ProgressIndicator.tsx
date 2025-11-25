import * as React from "react";
import { ProgressAdapter } from "@/shared/ui/lib/shadcn-adapter/ProgressAdapter";

interface ProgressIndicatorProps {
  value: number;
  className?: string;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  value,
  className,
}) => {
  return (
    <div className="w-full">
      <ProgressAdapter value={value} className={className} />
    </div>
  );
};
