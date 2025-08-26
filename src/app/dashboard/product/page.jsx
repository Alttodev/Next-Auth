'use client';
import { ListProducts } from "@/app/api/server";
import CardWidget from "@/app/components/widgets/CardWidget";
import { useQuery } from "@tanstack/react-query";
import React from "react";

function Product() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["List_Products"],
    queryFn: ListProducts,
  });
  return (
    <div>
      <div className="ml-10 flex space-x-2"></div>
      <CardWidget data={data} />
    </div>
  );
}

export default Product;
