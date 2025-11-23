import { createSlice } from '@reduxjs/toolkit'
import { v4 as uuid } from "uuid";

import image_1 from "../../assets/products/sneakers-1.png";
import image_2 from "../../assets/products/sneakers-2.png";
import image_3 from "../../assets/products/sneakers-3.png";
import image_4 from "../../assets/products/sneakers-4.png";

const products = [
    {
        id: uuid(),
        name: "sneakers 1",
        description: "Iconic sneakers with retro colorway.",
        price: 399,
        creationDate: "2025-01-05",
        image: image_1,
    },
    {
        id: uuid(),
        name: "sneakers 2",
        description: "Classic sneakers with premium leather finish.",
        price: 199,
        creationDate: "2025-01-08",
        image: image_2,
    },
    {
        id: uuid(),
        name: "sneakers 3",
        description: "Iconic sneakers with leather finish.",
        price: 99,
        creationDate: "2025-01-08",
        image: image_3,
    },
    {
        id: uuid(),
        name: "sneakers 4",
        description: "sneakers with retro with premium leather finish.",
        price: 259,
        creationDate: "2025-01-08",
        image: image_4,
    },
];

const productSlice = createSlice({
    name: 'product',
    initialState: {
        products,
    },
    reducers: {
        addProduct: (state, action) => {
            state.products.push(action.payload);
        },
        deleteProduct: (state, action) => {
            state.products = state.products.filter(p => p.id !== action.payload);
        },
        updateProduct: (state, action) => {
            const index = state.products.findIndex(p => p.id === action.payload.id);
            if (index !== -1) {
                state.products[index] = action.payload;
            }
        }
    },
})

export const { addProduct, deleteProduct, updateProduct, toggleSideBar } = productSlice.actions
export default productSlice.reducer
