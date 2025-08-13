import React, { useEffect } from 'react'
import ProductCart from './components/ProductCart'
import Navbar from './components/Navbar'
import ConfirmationModal from './components/Modal'
import { useDispatch, useSelector } from 'react-redux'
import { CalculateTotal } from './features/cart/cartSlice'

const App = () => {
  
  const { cartItems } = useSelector(store => store.cart)
   const { isOpen } = useSelector(store => store.modal)
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(CalculateTotal())
  }, [cartItems, dispatch])

  // useEffect(()=>{
  //   dispatch(getCartItems())
  // },[dispatch])

  return (
    <div className='bg-gray-50 min-h-[100vh]'>
      <Navbar></Navbar>
      {isOpen && <ConfirmationModal />}
      <ProductCart></ProductCart>
    </div>
  )
}

export default App
