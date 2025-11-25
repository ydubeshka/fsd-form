import * as React from "react";
import { Input } from "@/shared/ui/lib/shadcn-primitives/input";

export const InputAdapter = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>((props, ref) => {
  return <Input ref={ref} {...props} />;
});

InputAdapter.displayName = "InputAdapter";
