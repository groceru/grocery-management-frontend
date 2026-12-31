import { useMemo, useState } from 'react'
import {
    Search,
    Eye,
    X,
    ClipboardList,
    Clock,
    CheckCircle,
    XCircle
} from 'lucide-react'

import AdminLayout from './AdminLayout'
import { useStore } from '../context/StoreContext'

export default function ManageOrders() {

    const { orders, setOrders } = useStore()

    const [search, setSearch] = useState('')
    const [filter, setFilter] = useState('All')
    const [selectedOrder, setSelectedOrder] = useState(null)

    const update = (id, status) => {
        setOrders(old =>
            old.map(order =>
                order.id === id
                    ? { ...order, status }
                    : order
            )
        )

        if (selectedOrder?.id === id) {
            setSelectedOrder(old => ({ ...old, status }))
        }
    }

    const filteredOrders = useMemo(() => {
        return orders.filter(order => {
            const matchesSearch =
                String(order.id).toLowerCase().includes(search.toLowerCase()) ||
                (order.customer || 'Customer').toLowerCase().includes(search.toLowerCase())

            const matchesFilter =
                filter === 'All' || order.status === filter

            return matchesSearch && matchesFilter
        })
    }, [orders, search, filter])

    const totalOrders = orders.length

    const pendingOrders = orders.filter(
        order => order.status === 'Placed'
    ).length

    const completedOrders = orders.filter(
        order => order.status === 'Delivered'
    ).length

    const cancelledOrders = orders.filter(
        order => order.status === 'Cancelled'
    ).length

    const formatOrderId = id => `#${String(id).slice(-6)}`

    return (
        <AdminLayout
            title="Orders"
            subtitle="Review customer orders and manage their status."
        >

            {/* SUMMARY CARDS */}

            <div className="order-summary-grid">

                <div className="order-summary-card">
                    <div className="order-summary-icon">
                        <ClipboardList />
                    </div>
                    <div>
                        <p>Total Orders</p>
                        <h2>{totalOrders}</h2>
                    </div>
                </div>

                <div className="order-summary-card">
                    <div className="order-summary-icon pending">
                        <Clock />
                    </div>
                    <div>
                        <p>Pending</p>
                        <h2>{pendingOrders}</h2>
                    </div>
                </div>

                <div className="order-summary-card">
                    <div className="order-summary-icon delivered">
                        <CheckCircle />
                    </div>
                    <div>
                        <p>Delivered</p>
                        <h2>{completedOrders}</h2>
                    </div>
                </div>

                <div className="order-summary-card">
                    <div className="order-summary-icon cancelled">
                        <XCircle />
                    </div>
                    <div>
                        <p>Cancelled</p>
                        <h2>{cancelledOrders}</h2>
                    </div>
                </div>

            </div>


            {/* SEARCH AND FILTER */}

            <div className="admin-toolbar order-toolbar">

                <div className="admin-search">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search order ID or customer..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>

                <select
                    className="order-filter"
                    value={filter}
                    onChange={e => setFilter(e.target.value)}
                >
                    <option value="All">All Orders</option>
                    <option value="Placed">Placed</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Packed">Packed</option>
                    <option value="Ready for pickup">Ready for pickup</option>
                    <option value="Out for delivery">Out for delivery</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                </select>

                <span>{filteredOrders.length} orders</span>

            </div>


            {/* ORDERS TABLE */}

            {filteredOrders.length > 0 ? (

                <div className="admin-table-wrap">

                    <table className="admin-table">

                        <thead>
                            <tr>
                                <th>Order</th>
                                <th>Customer</th>
                                <th>Items</th>
                                <th>Total</th>
                                <th>Method</th>
                                <th>Status</th>
                                <th>Details</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredOrders.map(order => (

                                <tr key={order.id}>

                                    <td>
                                        <b>{formatOrderId(order.id)}</b>
                                        <small className="table-sub">
                                            {order.date}
                                        </small>
                                    </td>

                                    <td>
                                        <b>{order.customer || 'Customer'}</b>
                                        <small className="table-sub">
                                            {order.phone || 'No phone'}
                                        </small>
                                    </td>

                                    <td>
                                        {order.items.reduce(
                                            (sum, item) => sum + item.quantity,
                                            0
                                        )} items
                                    </td>

                                    <td>
                                        <b>₹{Number(order.total).toFixed(2)}</b>
                                    </td>

                                    <td>{order.method || 'N/A'}</td>

                                    <td>
                                        <select
                                            className="status-select"
                                            value={order.status}
                                            onChange={e =>
                                                update(order.id, e.target.value)
                                            }
                                        >
                                            <option value="Placed">Placed</option>
                                            <option value="Confirmed">Confirmed</option>
                                            <option value="Packed">Packed</option>
                                            <option value="Ready for pickup">Ready for pickup</option>
                                            <option value="Out for delivery">Out for delivery</option>
                                            <option value="Delivered">Delivered</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>
                                    </td>

                                    <td>
                                        <button
                                            type="button"
                                            className="order-view-btn"
                                            onClick={() => setSelectedOrder(order)}
                                        >
                                            <Eye size={16} />
                                            View
                                        </button>
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            ) : (

                <div className="panel-empty large-empty">
                    {orders.length === 0
                        ? 'No orders have been placed yet.'
                        : 'No orders match your search or filter.'}
                </div>

            )}


            {/* ORDER DETAILS MODAL */}

            {selectedOrder && (

                <div
                    className="modal-backdrop"
                    onClick={() => setSelectedOrder(null)}
                >

                    <div
                        className="product-modal order-details-modal"
                        onClick={e => e.stopPropagation()}
                    >

                        <div className="modal-heading">

                            <div>
                                <h2>Order Details</h2>
                                <p>{formatOrderId(selectedOrder.id)}</p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedOrder(null)}
                            >
                                <X />
                            </button>

                        </div>


                        {/* CUSTOMER DETAILS */}

                        <div className="order-detail-section">

                            <h3>Customer Information</h3>

                            <p>
                                <strong>Name:</strong>{' '}
                                {selectedOrder.customer || 'Customer'}
                            </p>

                            <p>
                                <strong>Phone:</strong>{' '}
                                {selectedOrder.phone || 'Not provided'}
                            </p>

                            <p>
                                <strong>Order Date:</strong>{' '}
                                {selectedOrder.date || 'N/A'}
                            </p>

                            <p>
                                <strong>Payment Method:</strong>{' '}
                                {selectedOrder.method || 'N/A'}
                            </p>

                        </div>


                        {/* ORDER ITEMS */}

                        <div className="order-detail-section">

                            <h3>Ordered Products</h3>

                            {selectedOrder.items.map((item, index) => (

                                <div
                                    className="order-item-row"
                                    key={item.id || index}
                                >

                                    <div>
                                        <b>{item.name}</b>
                                        <small>
                                            {item.quantity} × ₹{item.price}
                                        </small>
                                    </div>

                                    <strong>
                                        ₹{(
                                            Number(item.price) * item.quantity
                                        ).toFixed(2)}
                                    </strong>

                                </div>

                            ))}

                        </div>


                        {/* TOTAL */}

                        <div className="order-detail-total">
                            <span>Order Total</span>
                            <strong>
                                ₹{Number(selectedOrder.total).toFixed(2)}
                            </strong>
                        </div>


                        {/* STATUS */}

                        <div className="order-detail-section">

                            <label>
                                <strong>Update Order Status</strong>
                            </label>

                            <select
                                className="status-select order-detail-status"
                                value={selectedOrder.status}
                                onChange={e =>
                                    update(selectedOrder.id, e.target.value)
                                }
                            >
                                <option value="Placed">Placed</option>
                                <option value="Confirmed">Confirmed</option>
                                <option value="Packed">Packed</option>
                                <option value="Ready for pickup">Ready for pickup</option>
                                <option value="Out for delivery">Out for delivery</option>
                                <option value="Delivered">Delivered</option>
                                <option value="Cancelled">Cancelled</option>
                            </select>

                        </div>

                        <button
                            type="button"
                            className="primary-btn full-btn"
                            onClick={() => setSelectedOrder(null)}
                        >
                            Close Details
                        </button>

                    </div>

                </div>

            )}

        </AdminLayout>
    )
}