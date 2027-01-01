import Image from "next/image";
import type { Product } from "@/libs/types";
import { FetchProductDetail, AddItemToCart, ReviewProduct } from "@/libs/actions";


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
        image: "",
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
                    <Image src={product.image} alt={product.name} width={350} height={350} />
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

            <div className="flex flex-row gap-50 my-4">
                <div>
                    <form action={ReviewProduct}>
                        <div>
                            <input type="number" name="product" defaultValue={product.id} hidden />
                            <input type="text" name="product_slug" defaultValue={product.slug} hidden />
                        </div>

                        <div>
                            <textarea name="comment" cols={40} rows={5} className="border-1 px-2 py-1 rounded" placeholder="Comment on the Game">
                            </textarea>
                        </div>

                        <div>
                            <label htmlFor="rating">Rate: </label>
                            <select name="rating" id="rating" className="border-1 my-2">
                                <option value={0}>0</option>
                                <option value={1}>1</option>
                                <option value={2}>2</option>
                                <option value={3}>3</option>
                                <option value={4}>4</option>
                                <option value={5}>5</option>
                            </select>
                        </div>

                        <div>
                            <input type="submit" value="Post" className="bg-[#222] text-white px-10 py-2 rounded" />
                        </div>
                    </form>
                </div>

                <div className="w-[100%]">
                    {product.reviews.length ? product.reviews.map(review => (
                        <div key={review.id} className="border-1 flex flex-col gap-1 w-[100%] px-2 py-2 rounded">
                            <div className="flex flex-row gap-2">
                                <div className="w-[32px] h-[32px] bg-[#222] rounded-[50%]"></div>
                                <div className="flex flex-row gap-8 justify-between">
                                    <span className="text-[18px] font-[600] my-1">
                                        {review.user}
                                    </span>

                                    <span className="text-[14px] opacity-70 my-2">
                                        {review.rating}
                                    </span>
                                </div>
                            </div>

                            <div className="text-[16px] mx-6">{review.comment}</div>
                        </div>
                    )) : 
                        <p>No Review Yet. Add some</p>
                    }
                </div>
            </div>
        </main>
    );
}