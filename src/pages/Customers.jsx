import Sidebar from '../components/Sidebar'
import { useState, useEffect } from 'react'

function Customers(){

  const [customers, setCustomers] = useState([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  useEffect(() => {
    const savedCustomers =
      JSON.parse(localStorage.getItem("customers")) || []

    setCustomers(savedCustomers)
  }, [])

  const addCustomer = () => {

    if(!name || !email){
      alert("Please fill all fields")
      return
    }

    const newCustomer = {
      id: Date.now(),
      name,
      email
    }

    const updatedCustomers = [...customers, newCustomer]

    setCustomers(updatedCustomers)

    localStorage.setItem(
      "customers",
      JSON.stringify(updatedCustomers)
    )

    setName('')
    setEmail('')
  }

  return(
    <div className="container">

      <Sidebar />

      <div className="main">

        <h1>Customer Management</h1>

        <div className="form">

          <h3>Add Customer</h3>

          <input
            type="text"
            placeholder="Customer Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Customer Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <button className="btn" onClick={addCustomer}>
            Save Customer
          </button>

        </div>

        <table className="table">

          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {
              customers.map((customer)=>(
                <tr key={customer.id}>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                  <td>Active</td>
                </tr>
              ))
            }

          </tbody>

        </table>

      </div>
    </div>
  )
}

export default Customers