import React from "react";

function CardComponents({ product }) {
  return (
    <div className="border border-red-400   rounded-lg flex justify-center items-center flex-col gap-3 ">
      <img className="bg-gray-400 w-full h-full object-cover" src={product.thumbnail} alt={product.title} />
      <div className="p-4">
        <h2 className="text-center text-red">{product.title}</h2>
      <p className="text-center text-green-700">{product.price}$

      </p>
      </div>
      
    </div>
  );
}

export default CardComponents;
