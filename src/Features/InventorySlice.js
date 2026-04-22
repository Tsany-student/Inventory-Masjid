import { createSlice } from '@reduxjs/toolkit';

const inventorySlice = createSlice({
  name: 'inventory',
  initialState: [],
  reducers: {
    tambahBarang: (state, action) => {
      state.push({ id: Date.now(), ...action.payload });
    },
    hapusBarang: (state, action) => {
      return state.filter(item => item.id !== action.payload);
    },
    updateBarang: (state, action) => {
      const { id, nama, jumlah } = action.payload;
      const index = state.findIndex(item => item.id === id);
      if (index !== -1) {
        state[index].nama = nama;
        state[index].jumlah = jumlah;
      }
    }
  },
});

export const { tambahBarang, hapusBarang, updateBarang } = inventorySlice.actions;
export default inventorySlice.reducer;