import { Link,useNavigate } from 'react-router-dom'
import { useState } from 'react'

function Login(){

  const navigate = useNavigate()

  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [error,setError] = useState('')

  const handleLogin = (e)=>{

    e.preventDefault()

    if(!email || !password){
      setError('All fields are required')
      return
    }

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if(!emailPattern.test(email)){
      setError("Invalid email format")
      return
    }

    const users =
      JSON.parse(localStorage.getItem("users")) || []

    const validUser = users.find(
      (user)=>
        user.email === email &&
        user.password === password
    )

    if(!validUser){
      setError("Invalid email or password")
      return
    }

    localStorage.setItem(
      "loggedInUser",
      JSON.stringify(validUser)
    )

    navigate('/dashboard')
  }

  return(
    <div className="login-container">

      <div className="login-box">

        <h2>CRM Login</h2>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          {
            error &&
            <p style={{color:'red'}}>
              {error}
            </p>
          }

          <button className="btn">
            Login
          </button>

        </form>

        <p style={{marginTop:'15px'}}>
          No account?
          <Link to="/register"> Register</Link>
        </p>

      </div>
    </div>
  )
}

export default Login