import { checkout } from "@/actions/cart";
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { FormEventHandler } from "react";
import { IoDownload } from "react-icons/io5"

export function Checkout({total}:{total:number}) {

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  
  e.preventDefault();
  const res = await checkout(total);
  alert(res?.data?.message|| '');
};

  return (
    <Dialog>
        <DialogTrigger asChild>
          <button className='text-white font-bold rounded p-2 bg-[#fe3547] cursor-pointer self-center w-full'>
                    Proceed To Checkout
            </button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
      <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Fill checkout Details</DialogTitle>
            <DialogDescription>
              Fill out your details so as we can ship your order
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <label htmlFor="name-1">Name</label>
              <input className="p-2  focus:outline-none border-b-2" id="name" name="name" placeholder="enter your name here" />
            </div>
            <div className="grid gap-3">
              <label htmlFor="username-1">Email</label>
              <input className="p-2  focus:outline-none border-b-2" id="email"  placeholder="enter the email" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit"><IoDownload/> Download Receipt</Button>
          </DialogFooter>
      </form>
        </DialogContent>
    </Dialog>
  )
}
