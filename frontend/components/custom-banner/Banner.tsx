"use client"

import * as React from "react"
import Autoplay from "embla-carousel-autoplay"

import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Image from "next/image"

export function Banner() {
  const plugin = React.useRef(
    Autoplay({ delay: 2000 })
  )

  const banners = [
    '/banner1.png',
    '/banner2.png',
    '/banner3.png',
  ]

  return (
    <Carousel
      plugins={[plugin.current]}
      opts={{ loop: true }}   
      className="w-full -px-16"
      // onMouseEnter={plugin.current.stop}
      // onMouseLeave={plugin.current.reset}
    >
      <CarouselContent>
        {banners.map((itm, index) => (
          <CarouselItem key={index}>
            <div className="relative">
              <span className="absolute left-20 bottom-10 bg-[#fe3547] p-2 rounded text-white text-center">Shop Now</span>
                  <Image src={itm} width={200} height={200} className='w-full' alt='banner'/>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}
