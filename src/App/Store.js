import { configureStore } from '@reduxjs/toolkit';
import inventoryReducer from '../Features/InventorySlice';

export const store = configureStore({
  reducer: {
    inventory: inventoryReducer,
  },
});