import * as React from "react";
import { InputAdapter } from "@/shared/ui/lib/shadcn-adapter/InputAdapter";
import {
  ControlledComponentProps,
  FormFieldProps,
} from "@/shared/ui/lib/form-types";
import { LabelAdapter } from "@/shared/ui/lib/shadcn-adapter/LabelAdapter";

interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "name">,
    ControlledComponentProps,
    FormFieldProps {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, name, id, className, ...props }, ref) => {
    const inputId = id || name;

    return (
      <div className="flex flex-col space-y-2">
        <LabelAdapter htmlFor={inputId} className="text-sm leading-none font-medium">
          {label}
        </LabelAdapter>

        <InputAdapter
          ref={ref}
          id={inputId}
          name={name}
          className={error ? "border-red-500" : ""}
          aria-invalid={!!error}
          {...props}
        />

        {error && <p className="text-sm font-medium text-red-500">{error}</p>}
      </div>
    );
  },
);
Input.displayName = "FormInput";
