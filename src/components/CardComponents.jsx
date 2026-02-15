import React from "react";

function CardComponents({ product }) {
  return (
    <div className="border border-mainBlue rounded-lg flex flex-col gap-3">
      <div className="relative">
        <img src={product.thumbnail} alt={product.title} className="w-full hover:scale-110 transition-transform duration-1000" />   
        {/* <div className="absolute top-0 left-0 right-0 bottom-0 inset-0 transition-all duration-500 w-full h-full bg-mainGreen opacity-25 hover:opacity-0"></div> */}
      </div>
      <div className="p-4 flex flex-col items-center justify-center">
        <h2 className="text-center text-gray-500">{product.title}</h2>
        <p className="text-center text-mainBlue mt-3">{product.price}$</p>
        <button className="bg-mainBlue text-[12px] mx-auto text-white px-4 py-2 text-center rounded mt-3 hover:translate-y-3 transition-transform duration-1000">
          View More
        </button>
      </div>
    </div>
      
   
  );
}

export default CardComponents;
