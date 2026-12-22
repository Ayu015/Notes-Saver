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

  
      state.pastes.push(paste);
      localStorage.setItem("pastes", JSON.stringify(state.pastes));

      toast("paste created successfully");

      
    },
    updateToPastes:( state,action) => {
      
    },
    resetAllPastes: (state, action) => {
      
    },
    removeFromPastes: (state , action)=>{

    },
  }
})

export const { addToPastes, updateToPastes, resetAllPastes, removeFromPastes  } = pasteSlice.actions

export default pasteSlice.reducer