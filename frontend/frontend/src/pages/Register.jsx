import { useState } from "react"
import axios from "axios"

function Register(){

  const [username,setUsername] = useState("")
  const [password,setPassword] = useState("")

  const registerUser = async () => {

    try{

      const res = await axios.post(
        "http://127.0.0.1:8000/api/register/",
        {
          username:username,
          password:password
        }
      )

      alert(res.data.message)

    }catch(err){
      alert("Error creating user")
    }
  }

  return(

    <div className="container mt-5">

      <div className="card p-4">

        <h3>Register</h3>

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
          className="btn btn-success"
          onClick={registerUser}
        >
          Register
        </button>

      </div>

    </div>

  )
}

export default Register