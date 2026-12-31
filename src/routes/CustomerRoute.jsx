import { Navigate, Outlet } from 'react-router-dom'
import { useStore } from '../context/StoreContext'

export default function CustomerRoute() {
    const { user } = useStore()

    // Redirect users who are not logged in
    if (!user) {
        return <Navigate to="/login" replace />
    }

    // Prevent admins from accessing customer-only pages
    if (user.role !== 'CUSTOMER') {
        return <Navigate to="/" replace />
    }

    return <Outlet />
}