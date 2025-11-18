import VehicleSearchComponent from "../helpers/VehicleSearchComponent";
import BrandMarqueeComponent from "./BrandMarqueeComponent";

export default function HeroSection () {
    return (
        <section className="">
            <div className="mt-4 md:mt-10 lg:mt-20 w-4/5 mx-auto text-center">
                <h2 className="mb-4 font-bold text-2xl md:text-4xl">Find Your Perfect Vehicle</h2>
                <p className="text-gray-500 md:w-2/3 mx-auto md:text-xl text-pretty">Explore our extensive collection of vehicles available in premium locations worldwide</p>
            </div>

            <VehicleSearchComponent/>

            <BrandMarqueeComponent/>
        </section>
    );
}