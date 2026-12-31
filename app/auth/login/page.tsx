import Link from "next/link";
import { LoginUser } from "@/libs/actions";

export const instant = false;

export default function Login() {

    return (
        <main className="grid gap-2 my-8 mx-auto w-[40%]">
            <fieldset className="border-1 p-5">
                <legend className="text-center text-[36px] text-bold px-4">Login</legend>

                <div>
                    <form className="flex flex-col gap-4" action={LoginUser}>
                        <div className="flex flex-col">
                            <label htmlFor="username">Username</label>
                            <input type="username" name="username" id="username" 
                                className="border-1 h-10 rounded px-4 focus:outline-none" required />
                        </div>

                        <div className="flex flex-col">
                            <label htmlFor="password">Password</label>
                            <input type="password" name="password" id="password" 
                                className="border-1 h-10 rounded px-4 focus:outline-none" required />
                        </div>

                        <div className="flex flex-col mt-6">
                            <input type="submit" value="Login" 
                                className="border-1 h-20 rounded hover:bg-[#222] hover:text-white" />
                        </div>
                    </form>
                </div>

                <div className="text-center mt-8">
                    <p>Don't have an account?  <Link href={"/auth/register"} className="text-blue-700">Register</Link></p>
                </div>
            </fieldset>
        </main>
    );
}