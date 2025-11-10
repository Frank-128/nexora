import axios from "axios"

export const addProductToCart = async(itm:{productId:string,qty:number})=>{
    console.log("Base url is ",process.env.NEXT_PUBLIC_BASE_URL);
    const res = await axios.post(process.env.NEXT_PUBLIC_BASE_URL!+'cart',itm)
    return res.data
}

export const removeFromCart = async(productId:string)=>{
    const res = await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL!}cart/${productId}`,)
    return res.data
}

export const checkout = async(total:number)=>{
    const res = await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL!}cart/checkout`,{total})
    return res;
}