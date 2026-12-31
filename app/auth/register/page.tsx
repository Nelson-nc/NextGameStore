import Link from "next/link";
import { RegisterUser } from "@/libs/actions";

export const instant = false;

export default function Register() {

    return (
        <main className="grid gap-2 my-8 mx-auto w-[40%]">
            <fieldset className="border-1 p-5">
                <legend className="text-center text-[36px] text-bold px-4">Register</legend>

                <div>
                    <form className="flex flex-col gap-4" action={RegisterUser}>
                        <div className="flex flex-col">
                            <label htmlFor="first_name">FirstName</label>
                            <input type="text" name="first_name" id="first_name" 
                                className="border-1 h-10 rounded px-4 focus:outline-none" required />
                        </div>

                        <div className="flex flex-col">
                            <label htmlFor="last_name">LastName</label>
                            <input type="text" name="last_name" id="last_name" 
                                className="border-1 h-10 rounded px-4 focus:outline-none" required />
                        </div>

                        <div className="flex flex-col">
                            <label htmlFor="username">Username</label>
                            <input type="text" name="username" id="username" 
                                className="border-1 h-10 rounded px-4 focus:outline-none" required />
                        </div>

                        <div className="flex flex-col">
                            <label htmlFor="email">Email</label>
                            <input type="email" name="email" id="email" 
                                className="border-1 h-10 rounded px-4 focus:outline-none" required />
                        </div>

                        <div className="flex flex-col">
                            <label htmlFor="password">Password</label>
                            <input type="password" name="password" id="password" 
                                className="border-1 h-10 rounded px-4 focus:outline-none" required />
                        </div>

                        <div className="flex flex-col mt-6">
                            <input type="submit" value="Register" 
                                className="border-1 h-20 rounded hover:bg-[#222] hover:text-white" />
                        </div>
                    </form>
                </div>

                <div className="text-center mt-8">
                    <p>Already have an account?  <Link href={"/auth/login"} className="text-blue-700">Login</Link></p>
                </div>
            </fieldset>
        </main>
    );
}