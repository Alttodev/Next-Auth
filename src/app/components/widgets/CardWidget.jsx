"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import React, { useMemo } from "react";
import ButtonWidget from "./ButtonWidget";
import { useZustandCart } from "@/lib/Zustand";
import { motion } from "framer-motion";

function CardWidget({ data }) {
  const { addToCart } = useZustandCart();
  const product = useMemo(() => data, [data]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 p-4">
      {product?.products?.map((item, index) => (
        <motion.div
          key={index}
          className="w-full"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: index * 0.05 }}
          whileHover={{ scale: 1.02 }}
        >
          <Card className="flex flex-col justify-between h-full shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-base md:text-lg font-semibold truncate">
                {item.title}
              </CardTitle>
              <CardDescription>
                <Image
                  src={item.thumbnail}
                  width={300}
                  height={200}
                  alt={item.title}
                  className="rounded object-cover w-full h-[180px]"
                />
              </CardDescription>
            </CardHeader>

            <CardContent className="text-sm text-gray-700 h-[60px]">
              <p>{item.description.split(" ").slice(0, 12).join(" ")}...</p>
            </CardContent>

            <CardFooter className="flex flex-col gap-2 mt-auto">
              <div className="flex justify-between items-center w-full">
                <p className="text-lg font-bold text-primary">₹{item.price}</p>
                <span className="text-xs bg-yellow-100 px-2 py-1 rounded">
                  Ad
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 w-full mt-2">
                <ButtonWidget
                  onClick={() => addToCart(item)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Add to Cart
                </ButtonWidget>
                <ButtonWidget className="flex-1 bg-green-600 hover:bg-green-700 text-white">
                  Buy Now
                </ButtonWidget>
              </div>
            </CardFooter>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}

export default CardWidget;
