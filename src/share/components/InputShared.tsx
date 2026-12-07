import { forwardRef, type ComponentPropsWithoutRef } from "react";

interface InputSharedProps extends ComponentPropsWithoutRef<"input"> {
  label: string;
}

export const InputShared = forwardRef<HTMLInputElement, InputSharedProps>(
  ({ label, id, className = "", ...props }, ref) => {
    const inputId = id || label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="mb-4">
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold text-slate-600 mb-1.5"
        >
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          {...props}
          className={`w-full px-3.5 py-2.5 text-sm text-slate-800 bg-white border border-slate-200 rounded-md placeholder:text-slate-300 outline-none focus:border-indigo-500 focus:ring-3 focus:ring-indigo-500/15 transition ${className}`}
        />
      </div>
    );
  },
);

InputShared.displayName = "InputShared";
