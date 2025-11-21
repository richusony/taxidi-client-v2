import { SlSpeedometer } from "react-icons/sl";
import { GiSteeringWheel } from "react-icons/gi";
import { HiLocationMarker } from "react-icons/hi";
import { BiGasPump, BiUser } from "react-icons/bi";
import NewVehicleBadge from "../shared/NewVehicleBadge";

export default function VehicleDetailsComponent() {
    return <div className="mt-2 md:mt-0 md:w-1/2">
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
    </div>
}