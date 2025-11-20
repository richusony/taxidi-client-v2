"use client"
import Link from "next/link";
import { useState } from "react";
import { GrClose } from "react-icons/gr";
import { RiMenu3Line } from "react-icons/ri";
import { AnimatePresence, motion } from "motion/react"

interface NavMenuType {
    path: string,
    displayName: string
};

const MainMenuButton = () => (
    <li className="px-6 py-2 w-fit md:w-auto rounded md:rounded-full bg-gray-900 text-white"><Link href="/get-started">Get Started</Link></li>
)

export default function UserNavbar() {
    const [showNavMenu, setShowNavMenu] = useState(false);
    const navMenus: NavMenuType[] = [
        {
            path: "/about-us",
            displayName: "About Us"
        },
        {
            path: "/moments",
            displayName: "Moments"
        },
        {
            path: "/support",
            displayName: "Support"
        },
        {
            path: "/contact-us",
            displayName: "Contact Us"
        },
        {
            path: "",
            displayName: ""
        },
    ];
    return (
        <nav className="px-5 md:px-10 lg:px-15 xl:px-20 py-5 flex justify-between items-center relative">
            <div>
                <Link href="/" className="font-bold text-xl md:text-2xl">TAXIDI</Link>
            </div>

            <div>
                {/* Larger Screens */}
                <ul className="hidden md:flex items-center gap-x-10 text-md font-semibold">
                    {
                        navMenus.map((menu, index) => (
                            <li key={index+menu.displayName} className="hover:underline"><Link href={menu.path}>{menu.displayName}</Link></li>
                        ))
                    }
                    <MainMenuButton />
                </ul>

                {/* Smaller Screens */}
                <div className="md:hidden">
                    <RiMenu3Line className="text-2xl" onClick={() => setShowNavMenu(true)} />
                    <AnimatePresence initial={false}>
                        {showNavMenu ?
                            (
                                <motion.div
                                    className="absolute right-0 top-0 h-screen w-screen px-5 py-6 bg-white z-10"
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0 }}
                                >
                                    <div className="mb-5"><GrClose className="float-end text-xl cursor-pointer" onClick={() => setShowNavMenu(false)} /></div>
                                    <ul className="text-md font-semibold">
                                        {
                                            navMenus.map((menu, index) => (
                                                <li key={index+menu.displayName} className="mb-4 hover:underline"><Link href={menu.path}>{menu.displayName}</Link></li>
                                            ))
                                        }
                                        <MainMenuButton />
                                    </ul>
                                </motion.div>
                            ) : null}
                    </AnimatePresence>
                </div>
            </div>
        </nav>
    );
}