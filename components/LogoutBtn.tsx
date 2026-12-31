"use client";

import { Logout } from "@/libs/actions";

export default function LogoutBtn() {

    return (<button className="text-[14px]" onClick={Logout}>Logout</button>);
}