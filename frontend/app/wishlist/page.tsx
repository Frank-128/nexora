'use client'
import useWishlist from '@/store/wishlist.store'

function Wishlist() {
    const {wishlist} = useWishlist();
  return (
    <div>
      {
        wishlist.map((itm,ind)=><div className='gap-2' key={ind}>{itm}</div>)
      }
    </div>
  )
}

export default Wishlist
