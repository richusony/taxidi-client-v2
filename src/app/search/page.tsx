import SearchSection from "../../../components/sections/SearchSection";
import VehicleListSection from "../../../components/sections/VehicleListSection";

export default function SearchPage() {
    return <section className="px-5">
        <section className="text-center">
            <h2 className="mt-5 text-2xl md:text-3xl xl:text-4xl font-bold">Vehicle Catalog</h2>
            <p className="text-sm md:text-md lg:text-lg text-gray-500">Find your perfect ride</p>
        </section>

        <SearchSection />

        <VehicleListSection /> 
    </section>
}