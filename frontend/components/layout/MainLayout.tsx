"use client";
import Image from "next/image";
import React, { ReactNode } from "react";
import { AiOutlineUser } from "react-icons/ai";
import { FaUserAlt } from "react-icons/fa";
import { FaBasketShopping, FaHeart, FaPerson, FaUser } from "react-icons/fa6";
import { HiOutlineUser } from "react-icons/hi2";
import { IoBasketOutline, IoHeartOutline } from "react-icons/io5";
import CategoryDropdown from "./CategoryDropdown";
import useWishlist from "@/store/wishlist.store";
import { Badge } from "../ui/badge";
import useCart from "@/store/cart.store";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

function MainLayout({ children }: { children: ReactNode }) {
  const { wishlist } = useWishlist();
  const {cart} = useCart();
  const router = useRouter();

 const totalItems = cart.reduce((total,itm)=>total = total+itm.quantity,0)
 const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>

    <main className="w-full text-xs">
      <nav className="sm:px-16 px-8 max-sm:border-b-[0.5px] py-4 h-24 flex justify-between sticky border-[]">
        <div className="flex">
          <Link href={'/'}>
          <Image
            src={"/logo.png"}
            width={100}
            height={100}
            className="h-12  w-12 object-cover"
            alt="logo"
            />
            </Link>
          <div className="sm:flex hidden bg-gray-200 w-96 h-12 rounded-sm">
            <input
              placeholder="search here..."
              className="bg-transparent p-2 flex-1 focus:outline-none "
            />
            <button className="bg-[#fe3745] p-2 rounded-r-sm text-center text-white">
              search
            </button>
          </div>
        </div>

        <div className="flex  items-center gap-6">
          <div className="sm:flex flex-col items-center hidden  hover:text-[#fe3745] duration-300 pointer-cursor px-10 text-bold cursor-pointer">
            <HiOutlineUser />
            <span>My account</span>
          </div>
          <div className="flex flex-col items-center cursor-pointer hover:text-[#fe3745] transition duration-300 px-6 font-semibold">
            <div onClick={()=>router.push('/wishlist')} className="relative flex items-center justify-center">
              <IoHeartOutline className="text-lg" />
              <Badge
                variant="secondary"
                className="absolute -top-2 -right-3 text-[10px] px-1.5 py-0.5"
              >
                {wishlist.length}
              </Badge>
            </div>
            <span className="mt-1 max-sm:hidden">My Wishlist</span>
          </div>
          <div onClick={()=>router.push('/cart')} className="flex flex-col items-center cursor-pointer hover:text-[#fe3745] transition duration-300 px-6 font-semibold">
            <div className="relative flex items-center justify-center">
              <IoBasketOutline className="text-lg" />
              <Badge
                variant="secondary"
                className="absolute -top-2 -right-3 text-[10px] px-1.5 py-0.5"
              >
                {totalItems}
              </Badge>
            </div>
            <span className="mt-1 max-sm:hidden">My Cart</span>
          </div>

        </div>
      </nav>
      <nav className="w-full h-12 hidden  bg-black px-16 sm:flex">
        <CategoryDropdown />
        <ul className="flex gap-2 items-center justify-center ">
          <li className="text-white hover:text-[#fe3745] duration-300 pointer-cursor px-10 font-bold cursor-pointer">
            PROMOTIONS
          </li>
          <li className="text-white hover:text-[#fe3745] duration-300 pointer-cursor px-10 font-bold cursor-pointer">
            MY ORDERS
          </li>
          <li className="text-white hover:text-[#fe3745] duration-300 pointer-cursor px-10 font-bold cursor-pointer">
            PAYMENT HISTORY
          </li>
        </ul>
      </nav>
      <section className="px-16 p-4">{children}</section>
    </main>
                </QueryClientProvider>
  );
}

export default MainLayout;
