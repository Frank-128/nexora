'use client'
import { useGetProducts } from '@/actions/product';
import { Banner } from '@/components/custom-banner/Banner'
import ProductCard from '@/components/product/ProductCard'


function page() {
  
  const {data:products,isFetching} = useGetProducts();
  return (
    <div className='w-full flex flex-col '>
      <div>
     <Banner/> 
      </div>
      <div className='p-2 font-semibold text-xl'>Popular Products</div>
    
    {

    isFetching ? 'Loading...' :      
      <div className='grid sm:grid-cols-4 grid-cols-1   gap-4 p-2'> 
      {
        products?.map((itm:{name:string,_id:string,image:string},i:number)=><ProductCard name={itm.name} id={itm._id} key={i} image={itm.image} />)
      }
      

     </div>
    }
    </div>
  )
}

export default page
