import * as React from "react";
import { Button } from "@/shared/ui/lib/shadcn-primitives/button";

interface ButtonAdapterProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
}

export const ButtonAdapter = React.forwardRef<
  HTMLButtonElement,
  ButtonAdapterProps
>((props, ref) => {
  return <Button ref={ref} {...props} />;
});

ButtonAdapter.displayName = "ButtonAdapter";
