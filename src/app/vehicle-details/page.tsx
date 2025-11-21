import VehicleDetailsComponent from "../../../components/helpers/VehicleDetailsComponent";
import VehicleImageComponent from "../../../components/helpers/VehicleImageComponent";

export default function VehicleDetails() {
    return <section className="px-5 lg:px-10">
        <div className="mt-10 flex flex-col md:flex-row md:gap-x-5 lg:gap-x-10">
            <VehicleImageComponent />
            <VehicleDetailsComponent />
        </div>
    </section>
}