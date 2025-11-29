import Image from "next/image";
import { GiSteeringWheel } from "react-icons/gi";
import { BiGasPump, BiUser } from "react-icons/bi";
import Camry from "@/../public/vehicle-logo/TOYOTA_Camry-Hybrid-2023_main.jpg"
import NewVehicleBadge from "../shared/NewVehicleBadge";
import Link from "next/link";

export default function VehicleCard() {
    return <div className="mx-auto md:mx-0 bg-gray-100 p-5 w-fit rounded-md shadow-md">
        <div className="flex justify-between">
            <h2 className="font-semibold">Toyota Camry</h2>
            <NewVehicleBadge />
        </div>
        <h5 className="text-gray-500">Sedan</h5>
        <div className="my-2">
            <Image src={Camry} className="rounded" width={200} height={200} alt="Toyota Camry" />
        </div>
        <div className="mt-4 border-t-2 pt-2 border-gray-300 flex justify-between">
            <span className="flex flex-col justify-center items-center"><BiUser />4</span>
            <span className="flex flex-col justify-center items-center"><BiGasPump />Pertrol</span>
            <span className="flex flex-col justify-center items-center"><GiSteeringWheel /> Auto</span>
        </div>

        <div className="mt-4 flex justify-between">
            <span className="font-semibold">₹230/day</span>
            <Link href="/vehicle-details" className="px-4 py-1 bg-black text-white rounded-full">View</Link>
        </div>
    </div>
}