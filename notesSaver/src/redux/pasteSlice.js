import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast' ;

const initialState={
  pastes:localStorage.getItem("pastes")
  ?  JSON.parse(localStorage.getItem("pastes"))
  :[]
}

const pasteSlice = createSlice({
  name: 'pastes',
  initialState,
  reducers: {
    addToPastes: (state, action) => {
      const paste= action.payload ;

      //add a check -> paste already exist or not .

  
      state.pastes.push({ ...paste, isFavorite: false });
      localStorage.setItem("pastes", JSON.stringify(state.pastes));

      toast("paste created successfully");

      
    },
    updateToPastes:( state,action) => {
      const paste = action.payload;
      const index = state.pastes.findIndex((item)=>
        item.id == paste.id
      );
      if(index >=0){
        state.pastes[index] = {
          ...paste,
          isFavorite: state.pastes[index].isFavorite ?? false,
        };

        localStorage.setItem("pastes", JSON.stringify(state.pastes));
        toast.success("Paste Updated");
      }
    },
    resetAllPastes: (state) => {

      state.pastes = [];
      localStorage.removeItem("pastes");
      
    },
    removeFromPastes: (state , action)=>{
      const pasteId = action.payload;

      const index = state.pastes.findIndex((item)=>
      item.id ===  pasteId );

      if (index >= 0) {
        state.pastes.splice(index , 1);

        localStorage.setItem("pastes",JSON.stringify(state.pastes));

        toast.success("paste deleted");
      }

    },
    toggleFavorite: (state, action) => {
      const paste = state.pastes.find((item) => item.id === action.payload);

      if (paste) {
        paste.isFavorite = !paste.isFavorite;
        localStorage.setItem("pastes", JSON.stringify(state.pastes));
        toast.success(paste.isFavorite ? "Added to favorites" : "Removed from favorites");
      }
    },
  }
})

export const { addToPastes, updateToPastes, resetAllPastes, removeFromPastes, toggleFavorite } = pasteSlice.actions

export default pasteSlice.reducer
