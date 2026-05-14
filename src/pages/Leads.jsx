import Sidebar from '../components/Sidebar'
import { useState, useEffect } from 'react'

function Leads(){

  const [leads, setLeads] = useState([])

  const [leadName, setLeadName] = useState('')
  const [company, setCompany] = useState('')
  const [status, setStatus] = useState('New')

  const [error, setError] = useState('')

  useEffect(() => {

    const savedLeads =
      JSON.parse(localStorage.getItem("leads")) || []

    setLeads(savedLeads)

  }, [])

  const handleAddLead = () => {

    if(!leadName || !company || !status){
      setError("All fields are required")
      return
    }

    const newLead = {
      id: Date.now(),
      leadName,
      company,
      status
    }

    const updatedLeads = [...leads, newLead]

    setLeads(updatedLeads)

    localStorage.setItem(
      "leads",
      JSON.stringify(updatedLeads)
    )

    setLeadName('')
    setCompany('')
    setStatus('New')

    setError('')
  }

  return(
    <div className="container">

      <Sidebar />

      <div className="main">

        <h1>Lead Management</h1>

        {/* Add Lead Form */}

        <div className="form">

          <h3>Add New Lead</h3>

          <input
            type="text"
            placeholder="Lead Name"
            value={leadName}
            onChange={(e)=>setLeadName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Company Name"
            value={company}
            onChange={(e)=>setCompany(e.target.value)}
          />

          <select
            value={status}
            onChange={(e)=>setStatus(e.target.value)}
          >
            <option>New</option>
            <option>Contacted</option>
            <option>Converted</option>
          </select>

          {
            error &&
            <p style={{color:'red'}}>
              {error}
            </p>
          }

          <button
            className="btn"
            onClick={handleAddLead}
          >
            Add Lead
          </button>

        </div>

        {/* Lead Table */}

        <table className="table">

          <thead>
            <tr>
              <th>Lead</th>
              <th>Company</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {
              leads.map((lead)=>(
                <tr key={lead.id}>

                  <td>{lead.leadName}</td>

                  <td>{lead.company}</td>

                  <td>

                    <span
                      className={
                        lead.status === "New"
                        ? "status new"
                        : lead.status === "Contacted"
                        ? "status contacted"
                        : "status converted"
                      }
                    >
                      {lead.status}
                    </span>

                  </td>

                </tr>
              ))
            }

          </tbody>

        </table>

      </div>
    </div>
  )
}

export default Leads