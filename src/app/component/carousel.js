"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import heroes from "../data-sources/heroes"  
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Slider() {
 

  return (
    <Swiper
      modules={[Autoplay, Navigation, Pagination]}
      autoplay={{ delay: 3000 }}
      loop
      pagination
      navigation={{
        nextEl: ".nextBtn",
        prevEl: ".prevBtn",
      }}
      className="relative"
    >
      {heroes.map((hero, id) => (
        <SwiperSlide key={id}>
          <div className="w-full  h-120 bg-cover bg-no-repeat" style={{ backgroundImage: `url(${hero.image})` }}>
            <a href={hero.path} className="cursor-pointer">
              <div className="flex flex-col justify-center pt-40 h-[100%] gap-6 text-white bg-black/50 items-center">
                <p className="text-6xl font-extrabold uppercase tracking-tighter">
                  {hero.heading}
                </p>
                <p className="">{hero.text}</p>
                <button className="bg-white text-black px-4 py-2 rounded-2xl font-semibold">
                  Shop now
                </button>
              </div>
            </a>
          </div>
        </SwiperSlide>
      ))}

      <div className="text-2xl flex items-center gap-2 absolute  z-50  rounded-full right-12 bottom-8">
        <button className="prevBtn bg-white px-3 pb-1 rounded-full ">-</button>
        <button className="nextBtn bg-white px-2 pb-1 rounded-full">+</button>
      </div>
    </Swiper>
  );
}
