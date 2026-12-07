import { forwardRef, type ComponentPropsWithoutRef } from "react";

export interface SelectOption {
  value: string | number;
  label: string;
}

interface SelectSharedProps extends ComponentPropsWithoutRef<"select"> {
  label: string;
  options?: SelectOption[];
  placeholder?: string;
}

export const SelectShared = forwardRef<HTMLSelectElement, SelectSharedProps>(
  (
    { label, id, options, placeholder, children, className = "", ...props },
    ref,
  ) => {
    const selectId = id || label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="mb-4">
        <label
          htmlFor={selectId}
          className="block text-xs font-semibold text-slate-600 mb-1.5"
        >
          {label}
        </label>
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            {...props}
            className={`w-full appearance-none px-3.5 py-2.5 pr-10 text-sm text-slate-800 bg-white border border-slate-200 rounded-md outline-none focus:border-indigo-500 focus:ring-3 focus:ring-indigo-500/15 transition ${className}`}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}

            {options
              ? options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))
              : children}
          </select>

          {/* Flecha personalizada para mantener la estética limpia en todos los navegadores */}
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400">
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </div>
    );
  },
);

SelectShared.displayName = "SelectShared";
