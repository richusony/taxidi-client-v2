export default function SearchSection() {
    return <section className="mt-5">
        <div className="mx-auto bg-black p-5 flex flex-col md:flex-row md:justify-between w-fit gap-y-5 md:gap-x-10 rounded-xl shadow-md text-gray-200">
            <div className="flex flex-col">
                <label className="mb-1 font-semibold" htmlFor="pickupDate">Pickup</label>
                <input className="text-gray-400 w-fit datetime-input" id="pickupDate" type="datetime-local" />
            </div>
            <div className="hidden md:block h-full md:w-[0.2%] bg-gray-300 text-transparent rounded">--</div>
            <div className="flex flex-col">
                <label className="mb-1 font-semibold" htmlFor="returnDate">Return</label>
                <input className="text-gray-400 w-fit datetime-input" id="returnDate" type="datetime-local" />
            </div>
        </div>
    </section>
}