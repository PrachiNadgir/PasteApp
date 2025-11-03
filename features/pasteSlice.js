import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';

const initialState = {
  pastes: localStorage.getItem('pastes')
    ? JSON.parse(localStorage.getItem('pastes'))
    : []
};

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addToPastes: (state, action) => {
      const newPaste = action.payload;
      const exists = state.pastes.find(p => p.title === newPaste.title);
      if (exists) {
        toast.error('Already exists');
        return;
      }
      state.pastes.push(newPaste);
      localStorage.setItem('pastes', JSON.stringify(state.pastes));
      toast.success('Paste created');
    },

    updateToPastes: (state, action) => {
      const updated = action.payload;
      const index = state.pastes.findIndex(p => p.id === updated.id);
      if (index >= 0) {
        state.pastes[index] = updated;
        localStorage.setItem('pastes', JSON.stringify(state.pastes));
        toast.success('Paste updated');
      }
    },

    resetAllPastes: (state) => {
      state.pastes = [];
      localStorage.removeItem('pastes');
    },

    removeFromPastes: (state, action) => {
      const id = action.payload;
      const index = state.pastes.findIndex(p => p._id === id);
      if (index >= 0) {
        state.pastes.splice(index, 1);
        localStorage.setItem('pastes', JSON.stringify(state.pastes));
        toast.success('Paste deleted');
      }
     
    },
    
  }
});

export const {
  addToPastes,
  updateToPastes,
  resetAllPastes,
  removeFromPastes
} = pasteSlice.actions;

export default pasteSlice.reducer;
