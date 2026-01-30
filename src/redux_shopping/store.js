import { configureStore } from "@reduxjs/toolkit"; 
import ShoppingSlice from './Shopping'

export const store = configureStore({
    reducer : {
        cart : ShoppingSlice
    }
})


