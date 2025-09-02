import { useEffect } from 'react'
import MainRoutes from './routes/MainRoutes'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCurrentUser } from './features/auth/AuthActions'

const App = () => {
  const dispatch = useDispatch()
  const {currentUser} = useSelector((state) => state.user)
  
  useEffect(() => {
    dispatch(fetchCurrentUser())
  }, [dispatch])
  return (
    <>
      <MainRoutes />
    </>
  )
}

export default App