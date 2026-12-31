import type { Product, CartItem } from "./types";

export const products: Product[] = [
    {
        id: 1,
        name: "Sea of Fire",
        slug: "sea_of_fire",
        price: 11.99,
        stock: 200,
        description: "Sea of fires description",
        genres: [],
        developers: [
            {
                id: 1,
                name: "PiselGame",
                slug: "piselgame",
                get_products_count: 2
            }
        ],
        publishers: [],
        reviews: []
    },
    {
        id: 2,
        name: "Project Konoshika",
        slug: "project_konoshika",
        price: 35.59,
        stock: 2000,
        description: "Project Konoshika description",
        genres: [],
        developers: [
            {
                id: 2,
                name: "Cool Games",
                slug: "coolgames",
                get_products_count: 1
            }
        ],
        publishers: [],
        reviews: []
    },
    {
        id: 3,
        name: "Drastic Drivers",
        slug: "drastic_drivers",
        price: 59.99,
        stock: 100,
        description: "Drastic Drivers description",
        genres: [],
        developers: [
            {
                id: 1,
                name: "PiselGame",
                slug: "piselgame",
                get_products_count: 2
            }
        ],
        publishers: [],
        reviews: []
    }, 
    {
        id: 4,
        name: "Marvel AntMan",
        slug: "marvel_antman",
        price: 59.99,
        stock: 4000,
        description: "Marvel AntMan description",
        genres: [],
        developers: [
            {
                id: 2,
                name: "Marvel",
                slug: "marvel",
                get_products_count: 1
            }
        ],
        publishers: [],
        reviews: []
    }
]

export const items: CartItem[] = [
    {
        id: 1,
        cart: 1,
        product: products[2],
        quantity: 1,
        unit_price: products[2].price
    }
];