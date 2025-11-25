import * as React from "react";
import { ButtonAdapter } from "@/shared/ui/lib/shadcn-adapter/ButtonAdapter";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export const Button: React.FC<ButtonProps> = (props) => {
  return <ButtonAdapter {...props} />;
};
