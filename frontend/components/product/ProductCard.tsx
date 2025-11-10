"use client";
import { Card, CardContent, CardFooter } from "../ui/card";
import { GrStarOutline } from "react-icons/gr";
import Image from "next/image";
import {
  IoCart,
  IoCartOutline,
  IoEye,
  IoEyeOutline,
  IoHeart,
  IoHeartOutline,
} from "react-icons/io5";
import { useRouter } from "next/navigation";

interface ProductCardProps {
  name: string;
  image:string;
  id: string;
}

function ProductCard({
  name,
  image,
  id,
}: ProductCardProps) {
  const router = useRouter();
  return (
    <Card onClick={()=>router.push(`/product/${id}`)} className="rounded-lg relative group">
      <CardContent className="place-content-center place-items-center">
        <Image src={image} width={200} height={200} className="w-full h-40 object-cover" alt="logo" />
      </CardContent>
      <CardFooter className="flex flex-col items-center gap-3 py-2 border-t-[0.5px] border-gray-200 ">
        <div className="gap-2 flex">
          {Array(5)
            .fill("gray")
            .map((itm, ind) => (
              <GrStarOutline key={ind} size={14} color={itm} />
            ))}
        </div>
        <h1 className="text-sm font-light">{name}</h1>
      </CardFooter>
      <div className="absolute   rounded-lg duration-300 transition ease-in-out -my-6 bg-black/20 hidden sm:group-hover:flex items-center justify-center gap-4 inset h-full w-full">
        <div className="flex gap-5">
          <div className="relative group/heart cursor-pointer transition-transform duration-200 hover:scale-125">
            <IoEyeOutline
              size={22}
              className="text-red-600 opacity-100 group-hover/heart:opacity-0 transition-opacity duration-150"
            />

            
          </div>
          
        </div>
      </div>
    </Card>
  );
}

export default ProductCard;
