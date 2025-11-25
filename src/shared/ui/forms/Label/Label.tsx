import * as React from "react";
import { LabelAdapter } from "@/shared/ui/lib/shadcn-adapter/LabelAdapter";

interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  children: React.ReactNode;
  isRequired?: boolean;
}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ children, isRequired = false, className, ...props }, ref) => {
    const requiredClass = isRequired
      ? "font-semibold text-gray-800"
      : "font-medium";

    return (
      <LabelAdapter
        ref={ref}
        className={`text-sm leading-none ${requiredClass} ${className || ""}`}
        {...props}
      >
        {children}

        {isRequired && (
          <span className="ml-1 text-red-500 select-none" aria-hidden="true">
            *
          </span>
        )}
      </LabelAdapter>
    );
  },
);

Label.displayName = "FormLabel";
