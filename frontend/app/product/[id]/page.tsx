"use client";
import { Card, CardContent } from "@/components/ui/card";
import useCart from "@/store/cart.store";
import useWishlist from "@/store/wishlist.store";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Image from "next/image";
import { use, useState } from "react";
import { IoHeart, IoHeartOutline } from "react-icons/io5";

function page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [qty, setQty] = useState(0);

  const { addToWishlist, removeFromWishlist, wishlist } = useWishlist();
  const { addToCart } = useCart();
  const inWishlist = wishlist.includes(id);

  const handleWishlist = () => {
    
    !inWishlist ? addToWishlist(id) : removeFromWishlist(id);
  };

  const handleAddtoCart = ()=>{
    addToCart({ id,price:product?.price,image:product?.image,name:product?.name,quantity:qty });
    setQty(0);
  }

  const decreaseQty = () => {
    if (qty > 0) {
      setQty(qty - 1);
    }
  };

  const increaseQty = () => {
    setQty(qty + 1);
  };

  const getProduct = async()=>{
    const res = await axios.get(`http://localhost:5000/api/products/${id}`); 
    return res.data;
  }

  const {data:product,isFetching} = useQuery({
    queryKey:['product'],
    queryFn:getProduct
  })


  return (
    <>
    {
      isFetching ? <div>Loading...</div> : 
      <div className="grid  sm:grid-cols-2 gap-5">
      <Card>
      <CardContent className="flex items-center justify-center">
          <Image
            src={product?.image}
            width={400}
            height={400}
            className=""
            alt="product-image"
          />
        </CardContent>
      </Card>
      <div className="space-y-4">
        <h1 className="border-b-[0.5px] p-3 font-bold text-lg">
          {product?.name}
          </h1>
        <div className="p-3 text-sm space-y-4 border-b-[0.5px] ">
          <div className="flex sm:w-1/2 justify-between">
          <div>Brand</div>
            <div className="text-[#fe3745] font-bold">Luis Vuitton</div>
            </div>
          <div className="flex sm:w-1/2 justify-between">
          <div className="">Availability</div>
          <div className="">In stock</div>
          </div>
          </div>
          <h1 className="font-bold p-3 text-3xl border-b-[0.5px] ">$ {product?.price}</h1>
        <div className="flex items-center gap-2 p-3 border-b-[0.5px] ">
        <div>Qty : </div>
          <div className="flex ">
            <button
            disabled={qty < 1}
              onClick={decreaseQty}
              className="bg-gray-300 font-bold text-2xl w-14 rounded-l text-center cursor-pointer"
            >
            -
            </button>
            <span className="w-14 font-bold text-2xl text-center border-[0.5px]">
            {qty}
            </span>
            <button
            onClick={increaseQty}
              className="w-14 font-bold text-2xl text-center rounded-r border-[0.5px] cursor-pointer"
            >
              +
            </button>
          </div>
        </div>
        <div className="flex gap-3 ">
          <button
            disabled={qty < 1}
            onClick={handleAddtoCart}
            className="bg-[#fe3547] text-white p-2 rounded font-bold cursor-pointer duration-200 transition-transform hover:scale-101"
            >
            Add to cart
          </button>
          <button
            onClick={handleWishlist}
            className={`
                
            //   inWishlist ? "bg-[#fe3547]" : 
                bg-gray-100
             text-white p-2 rounded font-bold`}
             >
            {inWishlist ? (
                <IoHeart className="text-[#fe3547] text-lg" />
            ) : (
              <IoHeartOutline className="text-[#fe3547] text-lg" />
            )}
          </button>
          </div>
          </div>
          
          {id}
          </div>
        }
        </>
  );
}

export default page;
