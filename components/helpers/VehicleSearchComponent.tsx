"use client"
import { useRouter } from "next/navigation"

export default function VehicleSearchComponent () {
    const router = useRouter();
    return (
        <div className="mt-8 mb-20">
            <form className="w-full md:w-fit mx-auto border p-4 flex flex-col md:flex-row items-center gap-4 md:gap-16 shadow-md rounded-xl">
                <div className="flex flex-col">
                    <label htmlFor="pickupDate" className="mb-1 text-gray-600 font-semibold">Pick Up</label>
                    <input id="pickupDate" type="datetime-local" className="border px-2 py-2 w-fit rounded-md" />
                </div>
                <div className="flex flex-col">
                    <label htmlFor="returnDate" className="mb-1 text-gray-600 font-semibold">Return</label>
                    <input id="returnDate" type="datetime-local" className="border px-2 py-2 w-fit rounded-md" />
                </div>
                <div>
                    <button onClick={(e) =>{ e.preventDefault(); router.push("/search")}} className="px-6 py-2 bg-gray-900 text-white rounded">Search</button>
                </div>
            </form>
        </div>
    )
}