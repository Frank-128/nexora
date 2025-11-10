"use client"
import { useGetProducts } from '@/actions/product';
import { Checkout } from '@/components/cart/Checkout';
import EmptyCart from '@/components/cart/EmptyCart';
import useCart from '@/store/cart.store';
import { useQuery } from '@tanstack/react-query';
import Image from 'next/image';
import  { ReactNode } from 'react'
import { CgClose } from 'react-icons/cg';

function Cart() {
    const {cart,updateQuantity,removeFromCart} = useCart();
    const TD = ({children,className}:{children:ReactNode,className?:string})=><td className={'p-2 '+className}>{children}</td>

    const decreaseQty = (itm:{id:string,quantity:number})=>{
        updateQuantity(itm.id,itm.quantity-1)
    }
    const increaseQty = (itm:{id:string,quantity:number})=>{
        updateQuantity(itm.id,itm.quantity+1)
    }

    const totalItems = cart.reduce((total,itm)=>total = total + itm.quantity,0)
    const totalPrice = cart.reduce((total,itm)=>total = total + itm.quantity*itm.price,0)

  return (
    <div>
         <div className='text-center font-bold text-lg'>
      Cart Page 
        </div>
            
               {
                cart.length == 0 ? <EmptyCart/> :
        <div className='flex gap-x-5'>
                <table className='basis-4/5'>
                    <thead>

                    <tr className='grid grid-cols-5 bg-[#fe3547] rounded-lg p-4 text-white'>
                        <TD className='col-span-2'>Product Name</TD>
                        <TD>Product Price</TD>
                        <TD>Quantity</TD>
                        <TD>Total</TD>

                    </tr>
                    </thead>
                    <tbody>
                        { cart.map((itm,i)=> <tr className='grid grid-cols-5 border-b-[0.5px] p-2' key={i}>
                            <TD className='col-span-2 flex gap-x-2 items-center'>
                                <div onClick={()=>removeFromCart(itm.id)} className='rounded-full bg-[#fe3547]/80 p-3 h-10 w-10 mr-4 cursor-pointer hover:scale-103 place-content-center place-items-center text-center'>
                                    <CgClose className='text-white text-lg' />
                                </div>
                                <Image src={itm?.image} width={100} height={100} alt='product' className='h-16 w-16 rounded-lg object-cover bg-[#fe3547]/10' />
                                <div>
                                  <span className='font-semibold'>
                                    {itm.name}
                                    </span>  

                                </div>    

                            </TD>
                            <TD className='text-center place-content-center'>{itm?.price}</TD>
                            <TD className='text-center place-content-center'>
                                <div className="flex ">
            <button
              disabled={itm.quantity < 2}
              onClick={()=>decreaseQty(itm)}
              className="bg-gray-300 font-bold text-2xl w-14 rounded-l text-center cursor-pointer"
            >
              -
            </button>
            <span className="w-14 font-bold text-2xl text-center border-[0.5px]">
              {itm.quantity}
            </span>
            <button
              onClick={()=>increaseQty(itm)}
              className="w-14 font-bold text-2xl text-center rounded-r border-[0.5px] cursor-pointer"
            >
              +
            </button>
          </div>
                                
                                
                                
                                </TD>
                            <TD className='text-end place-content-center font-bold'>{itm.quantity*14000}/=</TD>
                        </tr>)}
                    </tbody>
                </table>
            
            <div className='border-[0.5px] rounded-lg h-fit basis-1/5 p-2 space-y-3'>
                <h1 className='p-2 border-b-[0.5px]'>Order summary</h1>
                <div className='flex justify-between'>
                    <div className='font-light'>Items</div>
                    <div className='font-bold '>{totalItems}</div>
                </div>
                <div className='flex justify-between'>
                    <div className='font-light'>Subtotal</div>
                    <div className='font-bold'>{totalPrice}</div>
                </div>
                
                <div className='flex justify-between'>
                    <div className='font-light'>Taxes</div>
                    <div className='font-bold'>{9}</div>
                </div>
                <div className='flex justify-between'>
                    <div className='font-light'>Discount(5%)</div>
                    <div className='font-bold'>{totalPrice*0.05}</div>
                </div>
                <div className='pt-2 border-t-[0.5px] flex justify-between'>
                    <div>Total</div>
                    <div className='font-bold'>{totalPrice*0.95}</div>
                </div>
                <Checkout total={totalPrice*0.95}/>

            </div>   
        </div>
               }
    </div>
  )
}

export default Cart;
