import { redirect } from "next/navigation";
import { FetchUserCart, PlaceOrder, isAuthenticated } from "@/libs/actions";
import type { Cart, CartItem } from "@/libs/types";

export const instant = false;

export default async function Order() {
    let total = 0.0;

    if (!(await isAuthenticated())) {
        redirect("/auth/login");
    }
    
    const cart: Cart = await FetchUserCart();
    cart.items.forEach(item => total += item.unit_price * item.quantity);

    if (cart.items.length < 1) {
        redirect("/cart");
    }

    return (
        <main className="grid gap-2 my-8 mx-auto w-[40%]">
            <h1 className="mb-2 text-2xl text-center">Checkout</h1>
            <div>
                <form className="flex flex-col gap-4" action={PlaceOrder}>
                    <fieldset>
                        <legend>Shipping Address</legend>
                        
                        <div className="flex flex-col ml-4 mt-2">
                            <label htmlFor="address">Address</label>
                            <input type="text" name="shipping_address" id="address" 
                                className="border-1 h-10 rounded px-4 focus:outline-none" required />
                        </div>

                        <div className="flex flex-col ml-4 mt-4">
                            <label htmlFor="email">Email</label>
                            <input type="email" name="email" id="email" 
                                className="border-1 h-10 rounded px-4 focus:outline-none" required />
                        </div>
                    </fieldset>

                    <fieldset>
                        <legend>Payment Method</legend>
                        
                        <div className="flex flex-col ml-4 mt-2">
                            <input type="text" name="account_no" id="account_no" 
                                className="border-1 h-10 rounded px-4 focus:outline-none" required />
                        </div>

                        <div className="flex flex-col ml-4 mt-2">
                            <input type="text" name="total" id="account_no" defaultValue={total}
                                className="border-1 h-10 rounded px-4 focus:outline-none" hidden />
                        </div>

                        <div className="flex flex-row justify-between mt-4 ml-4">
                            <p>Summary Total</p>
                            <p>${total}</p>
                        </div>
                    </fieldset>

                    <div className="flex flex-col mt-6">
                        <input type="submit" value="Place Order" 
                            className="border-1 h-20 rounded hover:bg-[#222] hover:text-white" />
                    </div>
                </form>
            </div>
        </main>
    );
}