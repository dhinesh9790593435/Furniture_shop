import {createSlice} from '@reduxjs/toolkit' 

const ShoppingSlice = createSlice({
    name : 'cart',
    initialState : {
        items : [],
    },
    reducers : {
        addToCart : (state,action) => {
            state.items.push(action.payload)
            console.log(action.payload)
        },
        increment : (state,action) => {
            const product = state.items.find((item) => 
            item.id === action.payload
            ) 

            if(product){
                product.quantity += 1;
                product.total = product.quantity * product.price
            }
        },

        decrement :(state,action) => {
            const product = state.items.find((item) => 
            item.id === action.payload
            )

            if(product){
                product.quantity -= 1;
                product.total = product.quantity * product.price
            }
        },
        remove : (state,action) =>{
            state.items = state.items.filter((item) => item.id != action.payload )
         }
    }
})



export const {addToCart,increment,decrement,remove} = ShoppingSlice.actions

export default ShoppingSlice.reducer;