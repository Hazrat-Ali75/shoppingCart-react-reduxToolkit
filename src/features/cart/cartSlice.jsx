import {  createSlice } from '@reduxjs/toolkit'
import cartData from '../../cartItem'
// import axios from 'axios'

// const url = 'https://course-api.com/react-useReducer-cart-project'

const initialState = {
  cartItems: cartData,
  amount: 4,
  total: 0,
  isLoading: false
}

// export const getCartItems = createAsyncThunk(
//   'cart/getCartItems',
//   async (_, thunkAPI) => {
//     try {
//       const res = await axios(url)
//       return res.data
//     } catch (error) {
//       return thunkAPI.rejectWithValue(error.message)
//     }
//   }
// )

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    ClearCart: state => {
      state.cartItems = []
    },
    RemoveItem: (state, action) => {
      const itemId = action.payload
      state.cartItems = state.cartItems.filter(item => item.id !== itemId)
    },
    IncreaseItem: (state, action) => {
      const itemId = action.payload
      const expectedItem = state.cartItems.find(item => item.id === itemId)
      expectedItem.amount = expectedItem.amount + 1
    },
    DecreaseItem: (state, action) => {
      const itemId = action.payload
      const expectedItem = state.cartItems.find(item => item.id === itemId)
      expectedItem.amount = expectedItem.amount - 1
    },
    CalculateTotal: state => {
      let amount = 0
      let total = 0
      state.cartItems.forEach(item => {
        amount = amount + item.amount
        total = total + item.amount * item.price
      })
      state.amount = amount
      state.total = total
    }
  },
  // extraReducers: (builder) => {
  //   builder
  //     .addCase(getCartItems.pending, state => {
  //       state.isLoading = true
  //     })
  //     .addCase(getCartItems.fulfilled, (state, action) => {
  //       state.isLoading = false
  //       state.cartItems = action.payload
  //     })
  //     .addCase(getCartItems.rejected, (state, action) => {
  //       console.log(action)
  //       state.isLoading = false
  //     })
  // }
})

export const {
  ClearCart,
  RemoveItem,
  IncreaseItem,
  DecreaseItem,
  CalculateTotal
} = cartSlice.actions
export default cartSlice.reducer
