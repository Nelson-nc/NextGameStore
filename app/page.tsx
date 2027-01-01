import Link from "next/link";
import Image from "next/image";
import { FetchProducts } from "@/libs/actions";
import type { Product, StoreResponse } from "@/libs/types";
import "@/styles/Home.module.css";


export default async function Home() {
    let result: StoreResponse = {genres: [], developers: [],publishers: [],products: []}

    try {
        result = await FetchProducts();
    } catch (error) {
        console.error(error);
    }

    const products: Product[] = result.products;

    return (
        <main className="px-8">
            <div className="flex flex-row justify-between">
                <h1 className="text-[14px]">Games</h1>
                <button className="border-1 border-[#222] px-3 rounded filter_btn">Filter</button>
            </div>

            <div className="product_container">
                {products.map(product => (
                    <div key={product.id} className="product_card grid gap-2">
                        <div>
                            {/* <div className="product_img"></div> */}
                            <Image src={product.image} alt={product.name} width={180} height={240} />
                        </div>

                        <div>
                            <h2 className="px-2 text-[14px]">
                                <Link href={`/${product.slug}`}>{product.name}</Link>
                            </h2>
                            {product.developers.map(developer => (
                                <p key={developer.id} className="px-2 text-[14px] opacity-60">{developer.name}</p>
                            ))}
                        </div>

                        <div>
                            <p className="px-2 text-[12px]">${product.price}</p>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}