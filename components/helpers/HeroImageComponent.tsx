import Image from "next/image"
import MapImage from "../../public/Hero-map.png"
import CarImage from "../../public/upscalemedia-transformed.png"

export function HeroImageComponent () {
    return <div className="relative w-1/2 h-fit bg-yellow-500 ">
        <Image src={MapImage} alt="Map image" className="absolute -top-25 shadow-inner w-full float-end object-cover"/>
        <Image src={CarImage} alt="Car image" className="absolute scale-200 -bottom-96 -right-20 object-cover" />
    </div>
}