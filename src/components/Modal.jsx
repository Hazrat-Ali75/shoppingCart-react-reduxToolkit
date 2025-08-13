import { useDispatch } from 'react-redux'
import { OpenModal } from '../features/modal/modalSlice'
import { ClearCart } from '../features/cart/cartSlice'

const ConfirmationModal = () => {
  const dispatch = useDispatch()
  return (
    <div className='fixed inset-0 bg-black/40 flex justify-center items-center z-50'>
      <div className='bg-white p-6 rounded-lg shadow-lg w-96'>
        <h3 className='text-lg font-medium text-gray-500'>
          Are you sure to delete all items ?
        </h3>
        <div className='flex justify-end gap-3 mt-6'>
          <button
            onClick={() => dispatch(OpenModal(false))}
            className='px-4 py-2 rounded bg-gray-200 hover:bg-gray-300'
          >
            Cancel
          </button>
          <button
            onClick={() => {
                dispatch(ClearCart())
                dispatch(OpenModal(false))
            }}
            className='px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600'
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmationModal
