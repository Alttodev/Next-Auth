"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import FormWrapper from "../forminputs/FormWrapper";
import CheckboxInput from "../forminputs/CheckboxInput";
import { useZustandPrice } from "@/lib/Zustand";

const products = [
  { label: "Food", value: "food" },
  { label: "Room", value: "room" },
];

const PriceSliderForm = () => {
  const { setProduct}=useZustandPrice()
  const { control, watch } = useForm({
    defaultValues: {
      products: [],
    },
  });

  const selectedProducts = watch("products");

  useEffect(() => {
    setProduct(selectedProducts)
  }, [selectedProducts]);

  return (
    <FormWrapper>
      <div className="flex flex-col gap-3">
        {products.map((product) => (
          <CheckboxInput
            key={product.value}
            name="products"
            control={control}
            label={product.label}
            value={product.value}
          />
        ))}
      </div>
    </FormWrapper>
  );
};

export default PriceSliderForm;
