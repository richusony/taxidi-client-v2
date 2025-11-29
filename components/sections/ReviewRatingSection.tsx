"use client"
import Image from "next/image";
import { FormEvent } from "react";
import { PiPaperPlaneRight } from "react-icons/pi";

export function ReviewRatingComponent() {
    const UserImage = "https://plus.unsplash.com/premium_photo-1671656349218-5218444643d8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    const handleInputChange = (e:FormEvent) => {
        e.preventDefault();
    };

    return <section className="mt-5">
        <h3 className="mb-2 font-bold">Reviews</h3>
        {
            Array(5).fill(null).map((_, index) => (
                <div key={"review" + index} className="mb-2 pb-2 border-b border-b-gray-300 flex gap-x-4">
                    <div className="min-w-12 md:max-w-13 max-h-12 md:max-h-13 rounded-full shadow-md">
                        <Image className="w-full h-full object-cover rounded-full" src={UserImage} width={100} height={100} alt="user image" />
                    </div>
                    <div className="">
                        <div>
                            <h4>John Mathew</h4>
                            <p className="text-sm text-gray-500">23/02/2023</p>
                        </div>

                        <div>
                            <p className="text-gray-600">
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Unde corporis veniam doloremque nulla quas excepturi ad maxime debitis necessitatibus ipsum sunt nemo sit quod quos pariatur magni eum, sequi eaque?
                            </p>
                        </div>
                    </div>
                </div>
            ))
        }

        <div className="">
            <div className="flex gap-x-1 md:gap-x-2 justify-between items-center">
                <div className="border w-full border-gray-500 rounded">
                    <textarea className="w-full px-2 md:px-4 py-2 md:py-3 outline-none" onChange={handleInputChange} placeholder="Really good experience!!!" />
                </div>

                <div className="h-9 md:h-11 w-10 md:w-11 text-center flex justify-center items-center rounded-full bg-black shadow-md cursor-pointer text-white text-lg"><PiPaperPlaneRight /></div>
            </div>
        </div>

    </section>
}