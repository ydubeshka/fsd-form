import * as React from "react";
import { Label } from "@/shared/ui/lib/shadcn-primitives/label";

export const LabelAdapter = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>((props, ref) => {
  return <Label ref={ref} {...props} />;
});

LabelAdapter.displayName = "LabelAdapter";
