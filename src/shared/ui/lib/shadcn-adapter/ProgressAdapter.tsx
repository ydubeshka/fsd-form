import * as React from "react";
import { Progress } from "@/shared/ui/lib/shadcn-primitives/progress";

interface ProgressAdapterProps {
  value: number;
  className?: string;
}

export const ProgressAdapter: React.FC<ProgressAdapterProps> = ({
  value,
  className,
}) => {
  return <Progress value={value} className={className} />;
};

