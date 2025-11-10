import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function EmptyCart() {
  return (
    <div className='flex flex-col items-center gap-4'>
        <Image src={'/empty-cart.png'} alt='empty-cart' className='w-64 h-64 bg-blue-300/20 rounded-lg p-4 object-cover' width={200} height={200}  />
      <div className='text-sm'>
         Your Cart is <span className='text-[#fe3547] font-semibold text-xl'>Empty!</span>
      </div>
      <Link href='/' className='p-2 w-fit bg-[#fe3547] rounded-sm text-center text-white font-semibold'>Explore Products</Link>
    </div>
  )
}

export default EmptyCart
