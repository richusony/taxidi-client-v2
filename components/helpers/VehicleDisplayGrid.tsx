import VehicleCard from "./VehicleCard";
import { MdOutlineMyLocation } from "react-icons/md";

export default function VehicleDisplay () {
    return <div className="md:w-[80%] rounded">
        <div className="mb-4 flex justify-between items-center">
            <h4 className="text-gray-500">Showing 6 of 239 items</h4>
            <button className="px-4 py-2 bg-black text-white rounded flex items-center gap-x-2"><span>Map</span> <MdOutlineMyLocation/></button>
        </div>

        <div className="flex flex-wrap justify-between gap-y-10 gap-x-1">
            {
                Array(15).fill(null).map((item, index) => <VehicleCard key={index} />)
            }
        </div>
    </div>
}