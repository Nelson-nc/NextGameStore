
export type Genre = {
    id: number
    name: string
    slug: string
    get_products_count: number
};

export type Developer = {
    id: number
    name: string
    slug: string
    image: string
    get_products_count: number
};

export type Publisher = {
    id: number
    name: string
    slug: string
    image: string
    get_products_count: number
};

export type Review = {
    id: number
    user: string
    product: number
    comment: string
    rating: number
};

export type Product = {
    id: number
    name: string
    slug: string
    price: number
    stock: number
    description: string
    image: string
    genres: Genre[]
    developers: Developer[]
    publishers: Publisher[]
    reviews: Review[]
};

export type StoreResponse = {
    genres: Genre[]
    developers: Developer[]
    publishers: Publisher[]
    products: Product[]
}

export type CartItem = {
    id: number
    cart: number
    product: Product
    quantity: number
    unit_price: number
};

export type Cart = {
    id: number
    user: string
    items: CartItem[]
}

export type CartRequest = {
    product: number
    quantity: number
}

export type RegisterUserRequest = {
    username: string
    first_name: string
    last_name: string
    email: string
    password: string
}

export type LoginUserRequest = {
    username: string
    password: string
}

export type OrderItem = {
    id: number
    order: number
    product: number
    quantity: number
    unit_price: number
}

export type OrderResponse = {
    id: number
    user: number
    total_amount: number
    payment_reference: string
    shipping_address: string
    email: string
    status: string
    items: OrderItem[]
    created_at: string
}