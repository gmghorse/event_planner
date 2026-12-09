import React from "react";
import MaxWidthWrapper from "./MaxWidthWrapper";
import Image from "next/image";

const Navbar = () => {
  return (
    <div>
      <MaxWidthWrapper>
        <div className="flex items-center justify-between p-6 md:gap-24 lg:gap-44">
          <div className="text-xl text-black font-bold flex flex-col items-center justify-center">
            <Image
              src="/events_worth_logo.svg"
              alt="Events Worth Logo"
              width={60}
              height={30}
            />
          </div>
          <div className="flex items-center space-x-4">
            <nav className="hidden md:flex space-x-6 ">
              <a
                href="#"
                className="text-gray-700 hover:text-gray-900 hover:font-medium transition duration-300 ease-in-out transform hover:scale-105"
              >
                Home
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-gray-900 hover:font-medium transition duration-300 ease-in-out transform hover:scale-105"
              >
                About
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-gray-900 hover:font-medium transition duration-300 ease-in-out transform hover:scale-105"
              >
                Services
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-gray-900 hover:font-medium transition duration-300 ease-in-out transform hover:scale-105"
              >
                Portfolio
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-gray-900 hover:font-medium transition duration-300 ease-in-out transform hover:scale-105"
              >
                Contact
              </a>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <button className="bg-[#6c1ead] text-amber-50 px-4 py-1 rounded-xl hover:bg-[#5a189a] cursor-pointer text-sm">
              Book Now
            </button>
          </div>
        </div>
      </MaxWidthWrapper>
    </div>
  );
};

export default Navbar;
