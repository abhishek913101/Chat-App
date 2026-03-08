import { useState } from "react"
import axios from "axios"

function Login({setUser}){

  const [username,setUsername] = useState("")
  const [password,setPassword] = useState("")

  const loginUser = async () => {

    try{

      const res = await axios.post(
        "http://127.0.0.1:8000/api/token/",
        {
          username:username,
          password:password
        }
      )

      localStorage.setItem("token",res.data.access)

      setUser(username)

    }catch(err){

      alert("Invalid login")

    }

  }

  return(

    <div className="container mt-5">

      <div className="card p-4">

        <h3>Login</h3>

        <input
          className="form-control mb-3"
          placeholder="Username"
          onChange={(e)=>setUsername(e.target.value)}
        />

        <input
          className="form-control mb-3"
          type="password"
          placeholder="Password"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button
          className="btn btn-primary"
          onClick={loginUser}
        >
          Login
        </button>

      </div>

    </div>

  )
}

export default Login