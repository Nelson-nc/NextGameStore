"use server";

import type { StoreResponse, Product, Cart, OrderItem, OrderResponse } from "./types"
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

const BaseUrl: string = "http://localhost:8000/api";


export async function FetchProducts(): Promise<StoreResponse> {
    "use cache";
    const response = await fetch(`${BaseUrl}/products/`);
    if (!response.ok) {
        throw new Error(`HTTP error fething products. status: ${response.status}`);
    }
    const data: StoreResponse = await response.json();
    return data;
}

export async function FetchProductDetail(productSlug: string): Promise<Product> {
    const response = await fetch(`${BaseUrl}/products/${productSlug}`);
    if (!response.ok) {
        throw new Error(`HTTP error fething product detail. status: ${response.status}`);
    }
    const data: Product = await response.json();
    return data;
}

export async function ReviewProduct(formData: FormData) {
    const comment = formData.get("comment");
    const rating = formData.get("rating");
    const product = formData.get("product");
    const product_slug = formData.get("product_slug");

    if (comment === null || rating === null || product === null) {
        throw new Error(`HTTP error Bad request/data.`);            
    }
    if (!(await isAuthenticated())) {
        throw new Error("Authentication Error");
    }

    const token = (await cookies()).get("auth_token")?.value;
    const response = await fetch(`${BaseUrl}/review/`, {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ comment: comment, rating: rating, product: product }),
    });

    if (!response.ok) {
        throw new Error(`HTTP error fething product detail. status: ${response.status}`);
    }

    redirect(`/${product_slug}`);
}

export async function RegisterUser(formData: FormData) {
    const payload = {
        username: formData.get("username"),
        first_name: formData.get("first_name"),
        last_name: formData.get("last_name"),
        email: formData.get("email"),
        password: formData.get("password")
    };

    if (payload.username === null || 
        payload.first_name === null || 
        payload.last_name === null || 
        payload.email === null || 
        payload.password === null) {
            throw new Error(`HTTP error Bad request/data.`);
        }

    const response = await fetch(`${BaseUrl}/auth/register/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok){
        throw new Error(`HTTP error creating user. Status: ${response.status}`);
    }

    redirect("/auth/login");
}

export async function LoginUser(formData: FormData) {
    const payload = {
        username: formData.get("username"),
        password: formData.get("password"),
    }

    if (payload.username === null || payload.password === null) {
        throw new Error(`HTTP error Bad request/data.`);
    }

    const response = await fetch(`${BaseUrl}/auth/token/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok){
        throw new Error(`HTTP error creating user. Status: ${response.status}`);
    }

    const { access, refresh } = await response.json();
    
    const store = await cookies();
    store.set("auth_token", access, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60,
    });

    store.set("refresh_token", refresh, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
    });

    redirect("/");
}

export async function isAuthenticated() {
    return (await cookies()).has("auth_token");
}

export async function Logout() {
    if (await isAuthenticated()) {
        (await cookies()).delete("auth_token");
    }
}

export async function FetchUserCart(): Promise<Cart> {
    if (!(await isAuthenticated())) {
        throw new Error("Authentication Error");
    }

    const token = (await cookies()).get("auth_token")?.value;
    const response = await fetch(`${BaseUrl}/cart/`, {
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
        }
    });

    if (!response.ok) {
        throw new Error(`HTTP error fething User cart. status: ${response.status}`);
    }

    const data: Cart = await response.json();
    return data;
}

export async function AddItemToCart(formData: FormData) {
    const payload = {
        product: formData.get("product"),
        quantity: formData.get("quantity"),
    };

    if (payload.product === null || payload.quantity === null) {
        throw new Error("Payload error missing data");
    }

    if (!(await isAuthenticated())) {
        throw new Error("Authentication Error");
    }

    const token = (await cookies()).get("auth_token")?.value;
    const response = await fetch(`${BaseUrl}/cart/items/create/`, {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        throw new Error(`HTTP error fething products. status: ${response.status}`);
    }
}

export async function UpdateCart(formData: FormData) {
    const quantity = formData.get("quantity");
    const item_id = formData.get("item_id");

    if (quantity === null || item_id === null) {
        throw new Error("Bad Request, missing quantity");
    }

    if (!(await isAuthenticated())) {
        throw new Error("Authentication Error");
    }

    const token = (await cookies()).get("auth_token")?.value;
    const response = await fetch(`${BaseUrl}/cart/items/update_delete/${item_id}`, {
        method: "PUT",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({quantity: quantity}),
    });

    if (!response.ok) {
        throw new Error(`HTTP error Updating Cart item #${item_id}. status: ${response.status}`);
    }

    redirect("/cart");
}

export async function DeleteCart(formData: FormData) {
    const item_id = formData.get("item_id");

    if (item_id === null) {
        throw new Error("Bad Request, missing quantity");
    }

    if (!(await isAuthenticated())) {
        throw new Error("Authentication Error");
    }

    const token = (await cookies()).get("auth_token")?.value;
    const response = await fetch(`${BaseUrl}/cart/items/update_delete/${item_id}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
        },
    });

    if (!response.ok) {
        throw new Error(`HTTP error Updating Cart item #${item_id}. status: ${response.status}`);
    }

    redirect("/cart");
}

export async function PlaceOrder(formData: FormData) {
    const email = formData.get("email");
    const shipping_address = formData.get("shipping_address");
    const account_no = formData.get("account_no");
    const total = formData.get("total");

    if (shipping_address === null || email === null || account_no === null || total === null) {
        throw new Error(`Bad Request requires shipping_address and email`);
    }

    if (!(await isAuthenticated())) {
        throw new Error("Authentication Error");
    }

    const token = (await cookies()).get("auth_token")?.value;
    const response = await fetch(`${BaseUrl}/order/`, {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email, shipping_address: shipping_address }),
    });

    if (!response.ok) {
        throw new Error(`HTTP error Placing Order. status: ${response.status}`);
    }

    const order: OrderResponse = await response.json();

    const response2 = await fetch(`${BaseUrl}/order/get_signature/${order.id}`, {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
        },
    });

    if (!response2.ok) {
        throw new Error(`HTTP error Placing Order. status: ${response2.status}`);
    }

    const { X_Payment_Signature } = await response2.json();
    console.log( X_Payment_Signature );

    const response3 = await fetch(`${BaseUrl}/order/checkout/`, {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
            "X-Payment-Signature": `${X_Payment_Signature}`,
        },
        body: JSON.stringify({
            event: "charge.success",
            data: {
                amount: total,
                currency: "USD",
                metadata: {
                    order_id: order.id
                }
            }
        }),
    });

    if (response3.status !== 201) {
        throw new Error(`HTTP error Placing Order. status: ${response.status}`);
    }

    redirect("/welcome");
}