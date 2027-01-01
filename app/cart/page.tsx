import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { FetchUserCart, isAuthenticated, UpdateCart , DeleteCart } from "@/libs/actions";
import type { Cart, CartItem } from "@/libs/types";
import "@/styles/Cart.module.css";
import { it } from "node:test";

export const instant = false;

export default async function Cart() {
    if (!(await isAuthenticated())) {
        redirect("/auth/login");
    }
    
    const cart: Cart = await FetchUserCart();
    const items: CartItem[] = cart.items;
    let total = 0.0;
    items.forEach(item => total += item.unit_price * item.quantity);

    return (
        <main className="px-8 grid gap-5 place-center">
            <div>
                <h1>Your Cart</h1>
            </div>

            <div className="w-[100%] mx-auto flex flex-col gap-4">
                <div className="flex flex-col gap-4 border-1 p-4 rounded">
                    <div className="flex flex-row justify-between">
                        <p>Total</p>
                        <p>${total}</p>
                    </div>

                    <div className="mx-auto w-[100%]">
                        <Link href={"/order"} 
                            className="border-1 px-8 py-2 rounded text-center hover:bg-[#222] hover:text-[#fff]">
                            Proceed to checkout
                        </Link>
                    </div>
                </div>

                <div className="flex flex-col gap-4 border-1 p-2 py-4 rounded">
                    {items.length ? items.map(item => (
                        <div key={item.id} className="flex flex-row justify-between px-4">
                            <div className="flex flex-row gap-4">
                                {/* <div className="w-[64px] h-[64px] bg-blue-700 rounded"></div> */}
                                <Image src={`http://localhost:8000${item.product.image}`} alt={item.product.name}
                                    width={64} height={64} />

                                <div className="flex flex-col gap-2 mt-1">
                                    <h2 className="text-[16px]">{item.product.name}</h2>
                                    <p className="text-[14px]">${item.unit_price}</p>
                                </div>
                            </div>

                            <div className="flex flex-row gap-2">
                                <form className="flex flex-row gap-[8px] mt-3" action={UpdateCart}>
                                    <input type="text" name="item_id" defaultValue={item.id} hidden />
                                    <input type="number" name="quantity" defaultValue={item.quantity} min={1} 
                                        className="border-1 rounded w-[36px] px-3" required />

                                    <input type="submit" value="Update" readOnly
                                        className="w-[65px] border-1 rounded hover:bg-[#222] hover:text-white" />
                                </form>

                                <form className="flex flex-row gap-[8px] mt-3" action={DeleteCart}>
                                    <input type="text" name="item_id" defaultValue={item.id} hidden />
                                    <input type="submit" value="Delete" readOnly
                                        className="w-[65px] border-1 rounded hover:bg-[#222] hover:text-white" />
                                </form>
                            </div>
                        </div>
                    )) : 
                        <p className="text-center">No item in cart</p>
                    }
                </div>
            </div>
        </main>
    );
}