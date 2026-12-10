'use client'

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import "swiper/css/pagination";

import Image from "next/image";

// IMPORTACION DE IMAGENES //

import remo1 from "../../../public/remo.jpg";
import remo2 from "../../../public/remo2.jpg";
import remo3 from "../../../public/remo3.jpg";
import remo4 from "../../../public/remo4.jpg";
import remo5 from "../../../public/remo 5.jpg";

type imgs = {
    id: number,
    src: Document,
    alt: string
}

const imgs = [
    {
        id: 1,
        src: remo1,
        alt: "Bote de remo"
    },
    {
        id: 2,
        src: remo2,
        alt: "Bote de remo"
    },
    {
        id: 3,
        src: remo3,
        alt: "Bote de remo"
    },
    {
        id: 4,
        src: remo4,
        alt: "Bote de remo"
    },
    {
        id: 5,
        src: remo5,
        alt: "Bote de remo"
    }
];

const CarrucelRemo = () => {
    return(
        <>
            <Swiper
                modules={[EffectCoverflow]}
                effect="coverflow"
                centeredSlides
                slidesPerView={3}
                loop
                coverflowEffect={{
                    rotate: 0,
                    depth: 150,
                    modifier: 3,
                    slideShadows: false,
                }}>
                        
                {imgs.map((image) => (
                    <SwiperSlide key={image.id}>
                        <Image
                            src={image.src}
                            alt={image.alt}
                            className="w-[700px] h-[250px] rounded-xl
                            shadow-xl shadow-secundary"
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </>
    )
}

export default CarrucelRemo;