// store.js
import { configureStore } from '@reduxjs/toolkit';


import cartReducer from './slice/cartSlice';
import authReducer from './slice/authSlice';
import productReducer from './slice/productSlice';


const store = configureStore({
  reducer: {
  cart: cartReducer,
    auth: authReducer,
    products: productReducer,
  },
});

export default store;
