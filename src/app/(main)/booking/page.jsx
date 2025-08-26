"use client";
import { usePathname } from "next/navigation";
import React from "react";

function Booking() {
  const pathname = usePathname();
  console.log(pathname, "pathname");

  return (
    <>
      <div>account details</div>
      <p>
        A closure is a function where it remember variables of the closure
        function even if the closure function get stopped execution.
      </p>
    </>
  );
}

export default Booking;
