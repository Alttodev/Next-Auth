"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

function Card() {
  const data = [
    {
      id: 1,
      name: "The Coldest Sunset",
      price: "$2,500",
      image: "/assets/toronto.jpg",
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit."
    },
    {
      id: 2,
      name: "Mountain View",
      price: "$3,200",
      image: "/assets/toronto.jpg",
      description: "Voluptatibus quia, nulla! Maiores et perferendis eaque."
    },
    {
      id: 3,
      name: "Ocean Breeze",
      price: "$2,800",
      image: "/assets/toronto.jpg",
      description: "Exercitationem praesentium nihil. Consectetur adipisicing."
    },
    {
      id: 4,
      name: "Forest Retreat",
      price: "$3,500",
      image: "/assets/toronto.jpg",
      description: "Nulla! Maiores et perferendis eaque, exercitationem."
    }
  ];

  return (
    <section className="mt-10">
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.map((item) => (
          <motion.div
            key={item.id}
            className="w-full rounded-[5px] shadow-lg"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1 }}
            whileHover={{ scale: 1.03 }}
          >
            <div className="relative h-48 w-full">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
              />

              <div className="absolute -top-2 -right-4">
                <span className="bg-[#D7B3A1] text-white px-2 py-1 rounded-[6px]">
                  New
                </span>
                <div className="absolute top-5 border-t-[10px] border-t-[#D7B3A1] border-l-8 border-l-transparent border-r-8 border-r-transparent" />
              </div>
            </div>
            <div className="px-6 py-4">
              <div className="font-bold text-xl mb-2 text-[#D7B3A1]">
                {item.name}
              </div>
              <p className="text-[#d5b6a6] text-base mb-2">
                {item.description}
              </p>
              <div className="font-bold text-lg text-[#D7B3A1]">
                {item.price}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Card;