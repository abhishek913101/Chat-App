// import Chat from "./Chat"

// function App() {
//   return (
//     <>
//       <Chat />
//     </>
//   )
// }

// export default App


// After login

import { useState } from "react"
import Chat from "./Chat"
import Login from "./pages/Login"
import Register from "./pages/Register"

function App(){

  const [user,setUser] = useState(null)
  const [page,setPage] = useState("login")

  if(!user){

    return(

      <div>

        {page === "login" && <Login setUser={setUser} />}

        {page === "register" && <Register />}

        <div className="text-center mt-3">

          <button
            className="btn btn-link"
            onClick={()=>setPage("login")}
          >
            Login
          </button>

          <button
            className="btn btn-link"
            onClick={()=>setPage("register")}
          >
            Register
          </button>

        </div>

      </div>

    )
  }

  return <Chat username={user} />

}

export default App