import FilterInputComponent from "./FilterInputComponent";

interface VehicleType {
    displayName: string;
    value: string;
    default: boolean;
};

const vehicleTypes: VehicleType[] = [
    { displayName: "Any", value: "none", default: true },
    { displayName: "SUV", value: "suv", default: false },
    { displayName: "Sedan", value: "sedan", default: false },
    { displayName: "Hatchback", value: "hatchback", default: false },
    { displayName: "Minivan", value: "minivan", default: false },
    { displayName: "Convertible", value: "convertible", default: false }
];

export default function VehicleFilterComponent() {

    return (
        <div className="hidden md:block md:w-[20%] h-fit p-5 bg-gray-100 rounded shadow-xl">
            <div className="border-b pb-1 border-gray-400 flex justify-between">
                <span className="font-semibold">Filters</span>
                <span className="text-gray-500 cursor-pointer">Reset</span>
            </div>

            <div className="mt-3">
                <h4 className="mb-1 font-semibold text-sm">Vehicle Type</h4>

                {vehicleTypes.map(item => (
                    <FilterInputComponent
                        key={item.value}
                        displayName={item.displayName}
                        value={item.value}
                        defaultValue={item.default}
                    />
                ))}
            </div>
        </div>
    );
}

export function MobileVehicleFilterComponent() {
    return <div className="md:hidden my-5">
        <h4 className="mb-2 text-gray-500">Filters</h4>
        <div>
            <select className="border px-1 py-1 rounded">
                {
                    vehicleTypes.map((item, index) => <option key={index+item.value} selected={item.default} value={item.value}>{item.displayName}</option>)
                }
            </select>
        </div>
    </div>
}
