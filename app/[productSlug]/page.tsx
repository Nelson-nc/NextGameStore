import type { Product } from "@/libs/types";
import { FetchProductDetail, AddItemToCart } from "@/libs/actions";

export const instant = false;

export default async function ProductDetail({ params, }: { params: Promise<{ productSlug: string }>}) {
    const { productSlug } = await params;
    let product: Product = {
        id: 0,
        name: "",
        slug: "",
        price: 0,
        stock: 0,
        description: "",
        genres: [],
        developers: [],
        publishers: [],
        reviews: []
    };

    try {
        product = await FetchProductDetail(productSlug);
    } catch (error) {
        console.error(error);
    }

    return (
        <main className="px-8 flex flex-col gap-12">
            <div className="flex flex-row gap-12">
                <div>
                    <div className="image_div bg-blue-700 w-[350px] h-[350px]"></div>
                </div>

                <div className="flex flex-col gap-6">
                    <div className="m-5">
                        <h1 className="text-[35px]">{product.name}</h1>
                        <p className="opacity-80 px-2">{product.reviews.length} reviews</p>
                    </div>

                    <div className="m-5 flex flex-col gap-4">
                        <p className="text-[22px]">${product.price}</p>
                        
                        <form action={AddItemToCart}>
                            <input type="number" name="product" value={product.id} hidden readOnly />
                            <input type="number" name="quantity" defaultValue={1} min={1} className="w-[50px] p-2 mr-4 rounded border-1" />
                            <button type="submit" className="border-1 px-3 py-2 rounded hover:bg-[#222] hover:text-[#fff]">Add to Cart</button>
                        </form>
                    </div>
                </div>
            </div>

            <div>
                <div>
                    <h2 className="text-[20px]">Description</h2>
                    <p className="text-[14px] opacity-80">{product.description}</p>
                </div>
            </div>
        </main>
    );
}