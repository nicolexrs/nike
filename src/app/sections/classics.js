"use client"
import { useRef } from "react";
import items from "../data-sources/items"


export default function Classics() {
    const sliderRef = useRef(null);
    function slideLeft(){
        if(!sliderRef.current) return
        sliderRef.current.scrollBy({
            left: -200,

        })
    }
    function slideRight(){
        if(!sliderRef.current) return
        sliderRef.current.scrollBy({
            left: 150,
        })
    }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center px-8">
        <p className="text-3xl   font-bold">Shop The Classics</p>
        <div className="flex items-center gap-2">
            <button onClick={slideLeft} className="bg-black text-white hover:bg-black/60 px-4 pb-2 pt-1 text-xl rounded-full">-</button>
            <button  onClick={slideRight} className="bg-black hover:bg-black/60 text-white px-3 pb-2 pt-1 text-xl rounded-full">+</button>
        </div>
      </div>
      <div ref={sliderRef} className="flex overflow-hidden hover:overflow-x-scroll scroll-smooth gap-4 p-2">
        {items.map((item, i) => (
           <div key={i} className="space-y-2">
             <div className="border h-70 w-60 rounded-2xl"></div>
             <p>{item.name}</p>
           </div>
          )
        )}
      </div>
    </div>
  );
}
