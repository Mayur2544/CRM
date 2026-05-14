import Sidebar from '../components/Sidebar'
import { useEffect, useState } from 'react'

function Dashboard() {

  const [customerCount, setCustomerCount] = useState(0)

  useEffect(() => {
    const customers = JSON.parse(localStorage.getItem("customers")) || []
    setCustomerCount(customers.length)
  }, [])

  return(
    <div className="container">
      <Sidebar />

      <div className="main">
        <h1>Dashboard</h1>

        <div className="cards">

          <div className="card">
            <h3>Total Customers</h3>
            <h2>{customerCount}</h2>
          </div>

          <div className="card">
            <h3>Total Leads</h3>
            <h2>560</h2>
          </div>

          <div className="card">
            <h3>Revenue</h3>
            <h2>$85,000</h2>
          </div>

        </div>

        <div className="card" style={{marginTop:'20px'}}>
          <h3>Sales Trend</h3>
          <p>Static Chart Placeholder</p>
        </div>

      </div>
    </div>
  )
}

export default Dashboard