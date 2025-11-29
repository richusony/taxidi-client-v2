import Image from "next/image";
import CarImage from "../../public/vehicle-logo/TOYOTA_Camry-Hybrid-2023_main.jpg"

export default function VehicleImageComponent() {
    return <div className="mb-5 md:mb-0 h-fit md:w-1/2">
        <div className="mx-auto mb-2">
            <Image src={CarImage} className="w-full rounded-md" alt="car image" width={300} height={300}/>
        </div>
        <div className="w-full flex gap-x-5 overflow-x-scroll hideScrollBar">
            <div className="w-16 md:w-24 shrink-0">
                <Image className="w-full h-full rounded" src={CarImage} alt="car image" width={82} height={82}/>
            </div>
            <div className="w-16 md:w-24 shrink-0">
                <Image className="w-full h-full rounded" src={CarImage} alt="car image" width={82} height={82}/>
            </div>
            <div className="w-16 md:w-24 shrink-0">
                <Image className="w-full h-full rounded" src={CarImage} alt="car image" width={82} height={82}/>
            </div>
            <div className="w-16 md:w-24 shrink-0">
                <Image className="w-full h-full rounded" src={CarImage} alt="car image" width={82} height={82}/>
            </div>
            <div className="w-16 md:w-24 shrink-0">
                <Image className="w-full h-full rounded" src={CarImage} alt="car image" width={82} height={82}/>
            </div>
            <div className="w-16 md:w-24 shrink-0">
                <Image className="w-full h-full rounded" src={CarImage} alt="car image" width={82} height={82}/>
            </div>
        </div>
    </div>
}