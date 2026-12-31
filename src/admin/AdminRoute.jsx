import { Navigate, Outlet } from 'react-router-dom'
import { useStore } from '../context/StoreContext'

export default function AdminRoute() {
    const { user } = useStore()

    if (!user || user.role !== 'ADMIN') {
        return <Navigate to="/login" replace />
    }

    return <Outlet />
}