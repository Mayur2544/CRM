import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

function Register(){

  const navigate = useNavigate()

  const [name,setName] = useState('')
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [error,setError] = useState('')

  const handleRegister = (e) => {

    e.preventDefault()

    if(!name || !email || !password){
      setError("All fields are required")
      return
    }

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if(!emailPattern.test(email)){
      setError("Invalid email format")
      return
    }

    if(password.length < 6){
      setError("Password must be at least 6 characters")
      return
    }

    const users =
      JSON.parse(localStorage.getItem("users")) || []

    const userExists =
      users.find((user)=> user.email === email)

    if(userExists){
      setError("Email already registered")
      return
    }

    const newUser = {
      name,
      email,
      password
    }

    users.push(newUser)

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    )

    alert("Registration Successful")

    navigate('/')
  }

  return(
    <div className="login-container">

      <div className="login-box">

        <h2>Create Account</h2>

        <form onSubmit={handleRegister}>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />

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
            Register
          </button>

        </form>

        <p style={{marginTop:'15px'}}>
          Already have account?
          <Link to="/"> Login</Link>
        </p>

      </div>
    </div>
  )
}

export default Register