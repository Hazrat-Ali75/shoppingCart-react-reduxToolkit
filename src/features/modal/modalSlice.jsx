import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    isOpen : false
}

const modalSlice = createSlice({
    name : 'modal',
    initialState,
    reducers : {
        OpenModal : (state, action)=>{
            state.isOpen = action.payload
        }
    }
})

export const {OpenModal} = modalSlice.actions
export default modalSlice.reducer