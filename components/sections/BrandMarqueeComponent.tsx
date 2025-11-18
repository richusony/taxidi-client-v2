"use client"
import Image from "next/image";
import { motion } from "motion/react";
import Acura from "../../public/vehicle-logo/Acura.png";
import AlfaRomeo from "../../public/vehicle-logo/Alfa Romeo.png";
import Skoda from "../../public/vehicle-logo/Skoda.png";
import BMW from "../../public/vehicle-logo/BMW.png";
import Chevrolet from "../../public/vehicle-logo/Chevrolet.png";
import Fiat from "../../public/vehicle-logo/Fiat.png";
import Ford from "../../public/vehicle-logo/Ford.png";
import Honda from "../../public/vehicle-logo/Honda.png";
import Hyundai from "../../public/vehicle-logo/Hyundai.png";
import Jeep from "../../public/vehicle-logo/Jeep.png";
import Kia from "../../public/vehicle-logo/Kia.png";
import Lexus from "../../public/vehicle-logo/Lexus.png";
import Mercedes from "../../public/vehicle-logo/Mercedes.png";
import MG from "../../public/vehicle-logo/MG.png";
import Nissan from "../../public/vehicle-logo/Nissan.png";
import Suzuki from "../../public/vehicle-logo/Suzuki.png";
import Tata from "../../public/vehicle-logo/Tata.png";
import Tesla from "../../public/vehicle-logo/Tesla.png";
import Volkswagen from "../../public/vehicle-logo/Volkswagen.png";


export default function BrandMarqueeComponent() {
    const brandImages = [
        { brand: "Mercedes", image: Mercedes },
        { brand: "Alfa Romeo", image: AlfaRomeo },
        { brand: "Honda", image: Honda },
        { brand: "BMW", image: BMW },
        { brand: "Hyundai", image: Hyundai },
        { brand: "Skoda", image: Skoda },
        { brand: "Acura", image: Acura },
        { brand: "Chevrolet", image: Chevrolet },
        { brand: "Fiat", image: Fiat },
        { brand: "Ford", image: Ford },
        { brand: "Jeep", image: Jeep },
        { brand: "Kia", image: Kia },
        { brand: "Lexus", image: Lexus },
        { brand: "MG", image: MG },
        { brand: "Nissan", image: Nissan },
        { brand: "Suzuki", image: Suzuki },
        { brand: "Tata", image: Tata },
        { brand: "Tesla", image: Tesla },
        { brand: "Volkswagen", image: Volkswagen },
    ];

    return (
        <div className="overflow-x-scroll scroll-smooth hideScrollBar">
            <motion.div
                className="flex gap-x-10"
                initial={{ x: "0%" }}
                animate={{ x: ["0%", "-100%"] }}  // scroll left
                transition={{
                    ease: "linear",
                    duration: 20,
                    repeat: Infinity,
                }}
            >
                {brandImages.map((img, index) => (
                    <div
                        key={index + img.brand}
                        className="shrink-0 w-25 h-25 flex items-center justify-center"
                    >
                        <Image
                            src={img.image}
                            alt={img.brand}
                            className="object-contain"
                            width={120}
                            height={120}
                        />
                    </div>
                ))}
            </motion.div>
        </div>
    )
};
