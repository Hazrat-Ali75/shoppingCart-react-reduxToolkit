import React from 'react'
import { FaCartPlus } from 'react-icons/fa'
import { useSelector } from 'react-redux'

const Navbar = () => {
  const {amount} = useSelector((store)=> store.cart)
  return (
    <nav className='flex justify-between items-center px-12 py-3 bg-gray-50 shadow-sm'>
      <h2 className='text-2xl font-medium'>PhoneArena</h2>

      <div className='relative rounded-full bg-orange-500 p-2 ring-1 ring-cyan-600 flex items-center justify-center'>
        <FaCartPlus className='text-white text-lg' />
        <span className='absolute -right-1 -top-2 bg-green-500 text-white h-5 w-5 flex items-center justify-center text-xs rounded-full'>
          {amount}
        </span>
      </div>
    </nav>
  )
}

export default Navbar

