import Image from "next/image";
import { SlSpeedometer } from "react-icons/sl";
import { GiSteeringWheel } from "react-icons/gi";
import { HiLocationMarker } from "react-icons/hi";
import { BiGasPump, BiUser } from "react-icons/bi";
import NewVehicleBadge from "../shared/NewVehicleBadge";

export default function VehicleDetailsComponent() {
    const UserImage = "https://plus.unsplash.com/premium_photo-1671656349218-5218444643d8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    return <article className="mt-2 md:mt-0 md:w-1/2">
        <div className="border-b pb-4 border-b-gray-300">
            <div className="flex justify-between">
                <div className="flex items-center gap-x-1 md:gap-x-2">
                    <h1 className="font-bold text-lg md:text-2xl">Toyota Camry</h1>
                    <NewVehicleBadge />
                </div>
                <span className="font-semibold">₹350/day</span>
            </div>
            <h3 className="mt-1 flex gap-x-1 items-center text-sm md:text-md text-gray-600"><HiLocationMarker />Thaliparamba, Kannur, Kerala</h3>
        </div>

        <div className="mt-3 flex items-center justify-between lg:justify-start lg:gap-x-10  text-gray-600">
            <span className="flex gap-x-1 justify-center items-center"><BiUser />4</span>
            <span className="flex gap-x-1 justify-center items-center"><BiGasPump />Pertrol</span>
            <span className="flex gap-x-1 justify-center items-center"><GiSteeringWheel /> Automatic</span>
            <span className="flex gap-x-1 justify-center items-center"><SlSpeedometer /> 22Km</span>
        </div>

        <div className="my-3 flex items-center gap-x-2">
            <div className="w-10 h-10 rounded-full shadow-md">
                <Image className="w-full h-full object-cover rounded-full" src={UserImage} width={32} height={32} alt="Vehicle Owner image" />
            </div>
            <span className="font-semibold text-gray-500 italic hover:underline cursor-pointer">Sam Alex - Owner</span>
        </div>

        <div className="mt-5">
            <h4 className="font-semibold">Vehicle Details</h4>
            <div className="mt-1 flex flex-col gap-y-2 text-gray-500">
                <div className="flex justify-between">
                    <span>Type</span>
                    <span>Sedan</span>
                </div>
                <div className="flex justify-between">
                    <span>Colour</span>
                    <span>Gray</span>
                </div>
                <div className="flex justify-between">
                    <span>Air Bag</span>
                    <span>Six</span>
                </div>
                <div className="flex justify-between">
                    <span>GPS Navigation</span>
                    <span>Yes</span>
                </div>
                <div className="flex justify-between">
                    <span>Sunroof</span>
                    <span>Yes</span>
                </div>
            </div>
        </div>

        {/* Timeline */}
        <div className="mt-5">
            <h4 className="font-semibold">Timeline</h4>
            <div className="flex flex-col md:flex-row justify-between">
                <div className="mt-2 text-sm text-gray-500">
                    <span>12/02/2024</span> - <span>23/03/2024</span>
                    <p>23 Days</p>
                </div>
                <div>
                    <span>350 x 23 = ₹8050</span>
                </div>
            </div>
        </div>

        <div className="mt-5">
            <button className="py-2 w-full bg-black text-white rounded-md shadow-md cursor-pointer">Book Now</button>
        </div>
    </article>
}