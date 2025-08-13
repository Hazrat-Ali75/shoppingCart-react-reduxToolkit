import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  DecreaseItem,
  IncreaseItem,
  RemoveItem,
} from '../features/cart/cartSlice'
import { OpenModal } from '../features/modal/modalSlice'

const ProductCart = () => {
  const dispatch = useDispatch()
  const { cartItems, total, amount } = useSelector(store => store.cart)

  if (amount < 1) {
    return (
      <div>
        <h2 className='text-center text-xl font-medium pt-14 text-gray-500'>
          Your Cart <br /> is currently empty
        </h2>
      </div>
    )
  }
  return (
    <div className='w-[70%] mx-auto'>
      <h2 className='text-xl font-medium text-center py-10 text-gray-500'>
        Your Cart
      </h2>
      <div className='p-4 bg-gray-100 grid grid-cols-1 gap-4'>
        {cartItems.map(item => (
          <div
            key={item.id}
            className='flex gap-4 w-[500px] mx-auto justify-center items-center bg-gradient-to-r from-slate-600 to-slate-500 p-4 rounded'
          >
            <img
              className='border-1 w-[160px] h-[200px] border-gray-50 rounded object-fit'
              src={item.img}
              alt=''
            />
            <div className='flex flex-col gap-2'>
              <p className='text-white text-lg'>{item.title}</p>
              <span
                onClick={() => dispatch(RemoveItem(item.id))}
                className=' bg-orange-400 p-1 rounded w-[70px] text-center cursor-pointer'
              >
                remove
              </span>
            </div>
            <h3 className='text-lg font-bold text-gray-100'>{item.price}$</h3>
            <div className='flex gap-2 items-center justify-center'>
              <span
                onClick={() => {
                  item.amount === 1
                    ? dispatch(RemoveItem(item.id))
                    : dispatch(DecreaseItem(item.id))
                }}
                className='px-2 text-lg bg-gray-700 text-white rounded cursor-pointer'
              >
                -
              </span>
              <h3 className='text-lg text-white font-medium'>{item.amount}</h3>
              <span
                onClick={() => dispatch(IncreaseItem(item.id))}
                className='px-2 text-lg bg-gray-700 text-white rounded cursor-pointer'
              >
                +
              </span>
            </div>
          </div>
        ))}
        <div className='h-[1px] bg-gray-200 w-full mt-8 mb-2'></div>
        <div className='flex justify-between items-center pb-4'>
          <h2 className='text-lg font-bold'>Total</h2>
          <h2 className='text-lg font-bold'>${total.toFixed(2)}</h2>
        </div>
      </div>
      <div className='pb-10 pt-6 flex justify-center'>
        <button
          onClick={() => dispatch(OpenModal(true))}
          className='text-white bg-red-500 p-2 rounded '
        >
          Clear all items
        </button>
      </div>
    </div>
  )
}

export default ProductCart
