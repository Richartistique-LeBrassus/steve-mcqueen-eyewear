"use client";
import { useState } from 'react';
import { ShoppingBag, Search } from 'lucide-react';
import Form from 'next/form';
import Drawer from './ui/drawer';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <nav className="bg-neutral-50 text-black fixed top-0 left-0 w-full z-50 shadow-sm
        py-1 md:py-2 uppercase"
      >
        <div className="mx-auto px-4 md:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="hidden xl:flex space-x-8 font-medium uppercase">
                <a href="#" className="hover:text-gray-600 transition">Eyeglasses</a>
                <a href="#" className="hover:text-gray-600 transition">Sunglasses</a>
                <a href="#" className="hover:text-gray-600 transition">Stories</a>
                <a href="#" className="hover:text-gray-600 transition">Support</a>
              </div> 
              <button
                aria-label="Mobile Menu"
                className="xl:hidden relative w-5 h-5 flex flex-col justify-center items-center"
                onClick={() => setIsOpen(!isOpen)}
              >
                <span
                  className={`absolute block h-0.5 w-5 bg-black transition-all duration-300 ease-in-out ${
                    isOpen ? "rotate-45" : "-translate-y-1.5"
                  }`}
                />
                <span
                  className={`absolute block h-0.5 w-5 bg-black transition-all duration-300 ease-in-out ${
                    isOpen ? "-rotate-45" : "translate-y-1.5"
                  }`}
                />
              </button>
            </div>   
              <div className="flex flex-col text-center
               absolute left-1/2 md:text-[22px] lg:text-2xl
                  transform -translate-x-1/2 font-bold text-xl tracking-wider hover:cursor-pointer">
                <span>
                  Steve M<span className="lowercase">c</span>Queen
                </span>
                <span className="text-xs  tracking-widest">
                  Eyewear
                </span>
              </div> 
            <div className="flex items-center space-x-6">
              <Search
                aria-label="Open search"
                onClick={() => setSearchOpen(true)}
              className="w-4 h-4 md:w-6 md:h-6 cursor-pointer hover:text-gray-600" />
              <ShoppingBag className="w-4 h-4 md:w-6 md:h-6 cursor-pointer hover:text-gray-600" />
            </div>
          </div>
        </div>  
        <div
          className={`xl:hidden bg-neutral-50 uppercase overflow-hidden transition-[max-height] duration-500 ease-in-out ${
            isOpen ? "max-h-96 border-t border-gray-200" : "max-h-0"
          }`}
        >
          <div className="flex flex-col space-y-9 p-4 font-medium">
            <a href="#" className="hover:text-gray-600">Eyeglasses</a>
            <a href="#" className="hover:text-gray-600">Sunglasses</a>
            <a href="#" className="hover:text-gray-600">Stories</a>
            <a href="#" className="hover:text-gray-600">Support</a>
          </div>
        </div>  
        <Drawer isOpen={isSearchOpen} onClose={() => setSearchOpen(false)}>
          <p className="tracking-widest">Search</p>
          <Form
            action="/search"
            className="w-full"
          >
          <input
            type="text"
            name="query"
            placeholder="Search..."
            className="w-full p-2 border mt-4"
          />
          </Form>
        </Drawer>
      </nav>
      <div
        className={`fixed inset-0 bg-black/90 backdrop-blur-sm transition-opacity duration-500 ease-in-out xl:hidden z-40 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsOpen(false)}
      />
    </>
  );
}