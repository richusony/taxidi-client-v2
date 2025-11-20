import VehicleDisplay from "../helpers/VehicleDisplayGrid";
import VehicleFilterComponent from "../helpers/VehicleFilterComponent";

export default function VehicleListSection () {
    return <section className="mt-10 md:px-5 md:flex justify-between gap-x-10">
        <VehicleFilterComponent />
        <VehicleDisplay />
    </section>
}