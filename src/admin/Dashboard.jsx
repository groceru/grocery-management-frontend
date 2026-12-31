import { useEffect, useState } from 'react'

import { Link } from 'react-router-dom'

import {
IndianRupee,
ShoppingBag,
Package,
AlertTriangle,
ArrowUpRight,
Users,
TrendingUp,
CalendarDays
} from 'lucide-react'

import AdminLayout from './AdminLayout'
import { useStore } from '../context/StoreContext'
import { api } from '../services/api'

// Frontend stock alert configuration
const LOW_STOCK_LIMIT = 5

export default function Dashboard() {

const { products, orders } = useStore()

// Backend report states
const [totalOrders, setTotalOrders] = useState(0)
const [totalRevenue, setTotalRevenue] = useState(0)
const [todaySales, setTodaySales] = useState(0)

const [reportLoading, setReportLoading] = useState(true)

// Fetch dashboard reports from Spring Boot
useEffect(() => {

const fetchDashboardReports = async () => {

  try {

    const [
      ordersResponse,
      revenueResponse,
      todayResponse
    ] = await Promise.all([

      api.get('/orders/reports/total-orders'),

      api.get('/orders/reports/total-sales'),

      api.get('/orders/reports/today-sales')

    ])

    setTotalOrders(Number(ordersResponse.data))
    setTotalRevenue(Number(revenueResponse.data))
    setTodaySales(Number(todayResponse.data))

  } catch (error) {

    console.error(
      'Failed to fetch dashboard reports:',
      error
    )

  } finally {

    setReportLoading(false)

  }

}

fetchDashboardReports()

}, [])

// Helper: safely read an order date
const getOrderDate = (order) => {

const value = order.createdAt || order.orderDate || order.date

if (!value) return null

const date = new Date(value)

return Number.isNaN(date.getTime()) ? null : date

}

// Exclude cancelled orders from frontend calculations
const validOrders = orders.filter(
order => String(
order.status || order.orderStatus || ''
).toUpperCase() !== 'CANCELLED'
)

// Identify low-stock products
const lowStockProducts = products.filter(
product => Number(
product.stockQuantity ?? product.stock ?? 0
) <= LOW_STOCK_LIMIT
)

// Identify unique customers
const customerList = [
...new Set(
orders
.map(order =>
order.customerEmail ||
order.email ||
order.customerId ||
order.customer
)
.filter(Boolean)
.map(customer => String(customer).toLowerCase().trim())
)
]

// Dashboard statistics
const stats = [

{
  label: 'Total products',
  value: products.length,
  icon: Package,
  tone: 'green'
},

{
  label: 'Total orders',
  value: reportLoading ? '...' : totalOrders,
  icon: ShoppingBag,
  tone: 'blue'
},

{
  label: 'Total revenue',
  value: reportLoading
    ? '...'
    : `₹${totalRevenue.toLocaleString('en-IN')}`,
  icon: IndianRupee,
  tone: 'peach'
},

{
  label: "Today's sales",
  value: reportLoading
    ? '...'
    : `₹${todaySales.toLocaleString('en-IN')}`,
  icon: TrendingUp,
  tone: 'purple'
},

{
  label: 'Low stock items',
  value: lowStockProducts.length,
  icon: AlertTriangle,
  tone: 'yellow'
},

{
  label: 'Customers',
  value: customerList.length,
  icon: Users,
  tone: 'purple'
}

]

// Sort orders by date, newest first
const recentOrders = [...orders]
.sort((a, b) => {

  const dateA = getOrderDate(a)
  const dateB = getOrderDate(b)

  if (!dateA || !dateB) return 0

  return dateB - dateA

})
.slice(0, 5)

// Calculate daily sales for the last seven days
const today = new Date()

const salesData = Array.from({ length: 7 }, (_, index) => {

const date = new Date(today)

date.setDate(today.getDate() - (6 - index))

const dayTotal = validOrders.reduce((total, order) => {

  const orderDate = getOrderDate(order)

  if (!orderDate) return total

  const sameDay =
    orderDate.getDate() === date.getDate() &&
    orderDate.getMonth() === date.getMonth() &&
    orderDate.getFullYear() === date.getFullYear()

  return sameDay
    ? total + Number(order.totalAmount ?? order.total ?? 0)
    : total

}, 0)

return {

  day: date.toLocaleDateString('en-IN', {
    weekday: 'short'
  }),

  amount: dayTotal

}

})

const maxSales = Math.max(
...salesData.map(day => day.amount),
1
)

return (

<AdminLayout
  title="Dashboard"
  subtitle="Here's what's happening at your store today."
>

  {/* Statistics */}

  <div className="stats-grid">

    {stats.map(stat => {

      const Icon = stat.icon

      return (

        <div className="stat-card" key={stat.label}>

          <span className={`stat-icon ${stat.tone}`}>
            <Icon size={20} />
          </span>

          <span>{stat.label}</span>

          <strong>{stat.value}</strong>

        </div>

      )

    })}

  </div>


  {/* Dashboard panels */}

  <div className="admin-panels">

    {/* Recent orders */}

    <section className="admin-panel">

      <div className="panel-heading">

        <div>
          <h3>Recent orders</h3>
          <p>Latest customer orders</p>
        </div>

        <Link to="/admin/orders">
          View all <ArrowUpRight size={15} />
        </Link>

      </div>

      {recentOrders.length > 0 ? (

        recentOrders.map((order, index) => (

          <div className="mini-row" key={order.id || index}>

            <span className="mini-avatar">

              {(order.customer || 'C')
                .charAt(0)
                .toUpperCase()}

            </span>

            <span>

              <b>{order.customer || 'Customer'}</b>

              <small>
                #{String(order.id || index + 1).slice(-6)}
                {' · '}
                {order.method || order.paymentMethod || 'Not specified'}
              </small>

            </span>

            <strong>
              ₹{Number(
                order.totalAmount ?? order.total ?? 0
              ).toLocaleString('en-IN')}
            </strong>

            <em className="status-pill">
              {order.orderStatus || order.status || 'Pending'}
            </em>

          </div>

        ))

      ) : (

        <div className="panel-empty">

          <ShoppingBag size={30} />

          <p>No orders yet.</p>

          <small>
            Customer orders will appear here.
          </small>

        </div>

      )}

    </section>


    {/* Low stock products */}

    <section className="admin-panel">

      <div className="panel-heading">

        <div>
          <h3>Stock watch</h3>

          <p>
            Products with stock at or below {LOW_STOCK_LIMIT}
          </p>
        </div>

        <Link to="/admin/products">
          Manage <ArrowUpRight size={15} />
        </Link>

      </div>

      {lowStockProducts.length > 0 ? (

        lowStockProducts.slice(0, 5).map(product => (

          <div className="stock-row" key={product.id}>

            <img
              src={product.imageUrl || product.image}
              alt={product.productName || product.name}
            />

            <span>

              <b>
                {product.productName || product.name}
              </b>

              <small>
                {product.categoryName || product.category}
              </small>

            </span>

            <strong className="stock-low">
              {product.stockQuantity ?? product.stock} left
            </strong>

          </div>

        ))

      ) : (

        <div className="panel-empty">

          <Package size={30} />

          <p>
            All products have healthy stock levels.
          </p>

        </div>

      )}

    </section>

  </div>


  {/* Sales overview */}

  <section className="admin-panel sales-overview">

    <div className="panel-heading">

      <div>

        <h3>
          <TrendingUp size={19} />
          Sales overview
        </h3>

        <p>
          Daily revenue for the last seven days
        </p>

      </div>

      <span className="sales-period">
        <CalendarDays size={15} />
        Last 7 days
      </span>

    </div>

    <div className="sales-chart">

      {salesData.map((day, index) => (

        <div
          className="sales-chart-column"
          key={index}
        >

          <strong>
            ₹{day.amount.toLocaleString('en-IN')}
          </strong>

          <div className="sales-bar-container">

            <div
              className="sales-bar"
              style={{
                height: `${Math.max(
                  (day.amount / maxSales) * 100,
                  3
                )}%`
              }}
            />

          </div>

          <span>{day.day}</span>

        </div>

      ))}

    </div>

  </section>

</AdminLayout>

)

}