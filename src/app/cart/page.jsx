"use client";

import { useState, useMemo, useEffect } from "react";
import { Slider } from "@/components/ui/slider";
import { useRouter, useSearchParams } from "next/navigation";
import PriceSliderForm from "../components/form/PriceSliderForm";
import { useZustandPrice } from "@/lib/Zustand";

export default function CartPage() {
  const router = useRouter();
  const { selectedProduct } = useZustandPrice();
  const [units, setUnits] = useState(100);

  console.log(selectedProduct, "product");
  const price = useMemo(() => {
    return units * 1;
  }, [units]);

  useEffect(() => {
    const newUrl = `/cart?price=${units}&product=${encodeURIComponent(
      selectedProduct
    )}`;
    router.replace(newUrl);
  }, [units, selectedProduct]);

  return (
    <div className="flex flex-col items-start w-full max-w-[500px] mx-auto py-12 md:py-20">
      <div className="text-center space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold">Pricing</h1>
        <p className="text-muted-foreground text-lg md:text-xl">
          Flexible pricing for your business needs. Adjust the number of units
          to see the price change in real-time.
        </p>
      </div>
      <div className="w-full mt-10 md:mt-16 space-y-6">
        <Slider
          value={[units]}
          onValueChange={(value) => setUnits(value[0])}
          min={100}
          max={1000}
          step={1}
          className="w-full"
        >
          <div>
            <div className="bg-primary" />
          </div>
          <div className="bg-primary text-primary-foreground">{units}</div>
        </Slider>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">100</span>
          <span className="text-muted-foreground">1000 </span>
        </div>
        <div className="bg-background rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold">₹{price.toFixed(0)}</span>
            {/* <Button size="lg">Buy Now</Button> */}
          </div>
        </div>
      </div>
      <div>
        <PriceSliderForm />
      </div>
    </div>
  );
}
