import { Checkbox } from "@/components/ui/checkbox";
import React from "react";
import { Controller } from "react-hook-form";

function CheckboxInput({ name, control, label, value }) {
  return (
    <div className="flex items-center space-x-2">
      <Controller
        name={name}
        control={control}
        render={({ field }) => {
          const isChecked = field.value?.includes(value);
          const handleChange = (checked) => {
            if (checked) {
              field.onChange([...(field.value || []), value]);
            } else {
              field.onChange(field.value?.filter((v) => v !== value));
            }
          };

          return (
            <>
              <Checkbox
                id={value}
                checked={isChecked}
                onCheckedChange={handleChange}
              />
              <label htmlFor={value} className="text-sm">
                {label}
              </label>
            </>
          );
        }}
      />
    </div>
  );
}

export default CheckboxInput;
