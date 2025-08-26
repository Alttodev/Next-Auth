import { Input } from "@/components/ui/input";
import { Eye, EyeOff } from "lucide-react";
import React from "react";
import { Controller } from "react-hook-form";

function PasswordInput({ name, control, placeholder, disabled, isOpen, onClick }) {
  return (
    <div className="relative w-full">
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            placeholder={placeholder}
            type={isOpen ? "text" : "password"} 
            disabled={disabled}
            className="pr-10"
          />
        )}
      />
      <span
        onClick={onClick}
        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground"
      >
        {isOpen ? <Eye size={18} /> :<EyeOff size={18} /> }
      </span>
    </div>
  );
}

export default PasswordInput;
