import { Link, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'

function Sidebar(){

  const navigate = useNavigate()

  useEffect(() => {

    const loggedInUser =
      localStorage.getItem("loggedInUser")

    if(!loggedInUser){
      navigate('/')
    }

  }, [navigate])

  const handleLogout = () => {

    const confirmLogout =
      window.confirm("Are you sure you want to logout?")

    if(confirmLogout){

      localStorage.removeItem("loggedInUser")

      alert("Logout Successful")

      navigate('/')
    }
  }

  return(
    <div className="sidebar">

      <h2>CRM Panel</h2>

      <Link to="/dashboard">Dashboard</Link>

      <Link to="/customers">Customers</Link>

      <Link to="/leads">Leads</Link>

      <Link to="/sales">Sales Pipeline</Link>

      <Link to="/admin">Admin</Link>

      <button
        className="btn"
        onClick={handleLogout}
        style={{
          marginTop:'30px',
          width:'100%',
          background:'red'
        }}
      >
        Logout
      </button>

    </div>
  )
}

export default Sidebar