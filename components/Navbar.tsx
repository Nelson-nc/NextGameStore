"use server";

import Link from "next/link";
import "@/styles/Navbar.module.css";
import { isAuthenticated } from "@/libs/actions";
import LogoutBtn from "./LogoutBtn";

export default async function LeftSidebar() {
    const is_authenticated = await isAuthenticated();

    return (
        <nav className="flex flex-row gap-2 justify-between">
            <div className="flex flex-row gap-20">
                <div className="flex flex-row flex-nowrap">
                    <h1 className="text-[20px]">GameStore</h1>
                </div>

                <div className="mr-4 flex flex-row gap-8">
                    <div className="flex flex-row flex-nowrap gap-6">
                        <Link href={"/"} className="text-[14px]">Home</Link>
                    </div>

                    <div className="flex flex-row flex-nowrap gap-6">
                        <Link href={"/cart"} className="text-[14px]">Cart</Link>
                    </div>
                </div>
            </div>

            { is_authenticated ?
                <div className="mb-6 flex flex-row gap-4">
                    <div className="flex flex-row flex-nowrap gap-6">
                        <Link href={"/dashboard"} className="text-[14px]">Dashboard</Link>
                    </div>
                    <div className="flex flex-row flex-nowrap">
                        <LogoutBtn />
                    </div>
                </div> :
                <div className="mb-6 flex flex-row gap-4">
                    <div className="flex flex-row flex-nowrap">
                        <Link href={"/auth/login"} className="text-[14px]">Sign In</Link>
                    </div>
                    <div className="flex flex-row flex-nowrap">
                        <Link href={"/auth/register"} className="text-[14px]">Sign Up</Link>
                    </div>
                </div>
            }
        </nav>
    )
}