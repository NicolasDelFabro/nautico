'use client'

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import "swiper/css/pagination";

import Image from "next/image";

// IMPORTACION DE IMAGENES //

import Funciona11 from "../../../public/funcional.png";
import Funcional2 from "../../../public/funcionalCard.png";

type imgs = {
    id: number,
    url: Document,
    alt: string
}

const imgs = [
    {
        id: 1,
        src: Funciona11,
        alt: "Grupo de personas haciendo ejercicio"
    },
    {
        id: 2,
        src: Funcional2,
        alt: "Grupo de personas haciendo ejercicio"
    }
]

const CarrucelFuncional = () => {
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

export default CarrucelFuncional;