'user client'

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import "swiper/css/pagination";

import Image from "next/image";

import Canotaje1 from "../../../public/canotaje.jpg";
import Canotaje2 from "../../../public/canotaje1.jpg";
import Canotaje3 from "../../../public/canotaje3.jpg";
import Canotaje4 from "../../../public/canotaje4.jpg";
import Canotaje5 from "../../../public/canotaje5.jpg";
import Canotaje6 from "../../../public/canotaje6.jpg";
import Canotaje7 from "../../../public/canotaje7.jpg";

type imgs = {
    id: number,
    src: Document,
    alt: string
}

const imgs = [
    {
        id: 1,
        src: Canotaje1,
        alt: "Conjunto de personas remando en botes por el arroyo Pergamino"
    },
    {
        id: 2,
        src: Canotaje2,
        alt: "Conjunto de personas remando en botes por el arroyo Pergamino"
    },
    {
        id: 3,
        src: Canotaje3,
        alt: "Conjunto de personas remando en botes por el arroyo Pergamino"
    },
    {
        id: 4,
        src: Canotaje4,
        alt: "Conjunto de personas remando en botes por el arroyo Pergamino"
    },
    {
        id: 5,
        src: Canotaje5,
        alt: "Conjunto de personas remando en botes por el arroyo Pergamino"
    },
    {
        id: 6,
        src: Canotaje6,
        alt: "Conjunto de personas remando en botes por el arroyo Pergamino"
    },
    {
        id: 7,
        src: Canotaje7,
        alt: "Conjunto de personas remando en botes por el arroyo Pergamino"
    }
]

const CarruecelCanotaje = () => {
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

export default CarruecelCanotaje