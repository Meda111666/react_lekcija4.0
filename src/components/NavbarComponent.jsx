import React, { useState } from "react";
import logo from "../assets/logo.png";
import { IoMenu } from "react-icons/io5";

function NavbarComponent() {
  const [toggle, setToggle] = useState(false);

  return (
    <div className="container mx-auto my-4 h-[80px]">
      <div className="flex flex-row items-center justify-between px-4">
        {/* Logo */}
        <div className="flex-1 flex justify-center md:justify-start">
          <img
            src={logo}
            alt="Logo"
            className="w-[80px] h-[40px] md:w-[120px] md:h-[60px]"
          />
        </div>

        {/* Mobile menu icon */}
        <div className="flex md:hidden lg:hidden">
          <IoMenu size={30} onClick={() => setToggle(!toggle)} />
        </div>

        {/* Desktop View */}
        <div className="hidden md:flex relative ">
          <ul className="flex items-center justify-between gap-5">
            <li className="bg-[#86d4aa] hover:bg-[#74c99a] text-[16px] text-[#ffffff] border border-[#86d4aa] p-2 font-semibold italic cursor-pointer">
              Home
            </li>
            <li className="bg-[#86d4aa] hover:bg-[#74c99a] text-[16px] text-[#ffffff] border border-[#86d4aa] p-2 font-semibold italic cursor-pointer">
              Products
            </li>
            <li className="bg-[#86d4aa] hover:bg-[#74c99a] transition-all duration-300 text-[16px] text-[#ffffff] border border-[#86d4aa] p-2 font-semibold italic cursor-pointer">
              Contact
            </li>
          </ul>
        </div>

        {/* Mobile view menu */}
        {toggle && (
          <div className="absolute top-[80px] right-0 bg-green-500/50 backdrop-blur-sm  md:hidden z-50 shadow-lg w-full">
            <ul className=" h-auto flex flex-col items-center justify-around">
              <li className=" hover:bg-[#74c99a] text-[16px] text-[#ffffff] border border-[#86d4aa] p-2 font-semibold italic cursor-pointer w-full text-center">
                Home
              </li>
              <li className=" hover:bg-[#74c99a] text-[16px] text-[#ffffff] border border-[#86d4aa] p-2 font-semibold italic cursor-pointer w-full text-center">
                Products
              </li>
              <li className=" hover:bg-[#74c99a] transition-all duration-300 text-[16px] text-[#ffffff] border border-[#86d4aa] p-2 font-semibold italic cursor-pointer w-full text-center">
                Contact
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default NavbarComponent;
