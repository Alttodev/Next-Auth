"use client";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { ListData } from "../api/server";
import { useSession } from "next-auth/react";


function Product() {
  const { data: session } = useSession();
  
  const { data, isLoading, isError } = useQuery({
    queryKey: ["products"],
    queryFn: ListData,
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Error: {isError.message}</div>;
  }

  return (
    <section className="mt-5">
      <div className="grid grid-cols-1">
        <h2>API : {data?.name}</h2>
        {/* <span>Token:{session ? session?.accessToken : "No Token"}</span> */}
      </div>
    </section>
  );
}

export default Product;
