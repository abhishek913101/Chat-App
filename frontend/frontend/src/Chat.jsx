// import { useEffect, useState, useRef } from "react"

// function Chat({ username }) {

//   const [socket, setSocket] = useState(null)
//   const [message, setMessage] = useState("")
//   const [messages, setMessages] = useState([])
//   const [room, setRoom] = useState("general")

//   const messagesEndRef = useRef(null)

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
//   }

//   useEffect(() => {
//     scrollToBottom()
//   }, [messages])


//   useEffect(() => {

//     setMessages([])

//     const ws = new WebSocket(`ws://127.0.0.1:8000/ws/chat/${room}/`)

//     ws.onmessage = (event) => {

//       const data = JSON.parse(event.data)

//       // chat history
//       if (data.history) {

//         setMessages(
//           data.history.map((msg) => ({
//             user: msg.username,
//             text: msg.message,
//             time: msg.time
//           }))
//         )

//       } else {

//         // new message
//         setMessages((prev) => [
//           ...prev,
//           {
//             user: data.username,
//             text: data.message,
//             time: data.time
//           }
//         ])

//       }

//     }

//     setSocket(ws)

//     return () => ws.close()

//   }, [room])


//   const sendMessage = () => {

//     if (socket && message !== "") {

//       socket.send(
//         JSON.stringify({
//           message: message,
//           username: username
//         })
//       )

//       setMessage("")

//     }

//   }


//   return (

//     <div className="container mt-5">

//       <div className="card shadow">

//         <div className="card-header bg-dark text-white">
//           Chat Room : {room}
//         </div>

//         <div className="card-body">

//           <select
//             className="form-control mb-3"
//             value={room}
//             onChange={(e) => setRoom(e.target.value)}
//           >

//             <option value="general">General</option>
//             <option value="python">Python</option>
//             <option value="django">Django</option>

//           </select>


//           <div
//             style={{
//               height: "350px",
//               overflowY: "scroll",
//               border: "1px solid #ddd",
//               padding: "10px",
//               backgroundColor: "#f8f9fa"
//             }}
//           >

//             {messages.map((msg, index) => (

//               <div
//                 key={index}
//                 className={`mb-3 d-flex ${
//                   msg.user === username
//                     ? "justify-content-end"
//                     : "justify-content-start"
//                 }`}
//               >

//                 <div>

//                   <div className="small text-muted">
//                     {msg.user}
//                   </div>

//                   <div
//                     className={`p-2 rounded ${
//                       msg.user === username
//                         ? "bg-primary text-white"
//                         : "bg-light"
//                     }`}
//                   >
//                     {msg.text}
//                   </div>

//                   <div className="small text-muted">
//                     {msg.time}
//                   </div>

//                 </div>

//               </div>

//             ))}

//             <div ref={messagesEndRef}></div>

//           </div>


//           <div className="d-flex mt-3">

//             <input
//               className="form-control me-2"
//               value={message}
//               onChange={(e) => setMessage(e.target.value)}
//               placeholder="Type message..."
//             />

//             <button
//               className="btn btn-primary"
//               onClick={sendMessage}
//             >
//               Send
//             </button>

//           </div>

//         </div>

//       </div>

//     </div>

//   )

// }

// export default Chat


// ========================== Better UI=============

import { useEffect, useState, useRef } from "react"

function Chat({ username }) {

  const [socket, setSocket] = useState(null)
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState([])
  const [room, setRoom] = useState("general")
  const [typingUser, setTypingUser] = useState("")
  const [systemMessage, setSystemMessage] = useState("")

  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])


  useEffect(() => {

    setMessages([])

    const ws = new WebSocket(`ws://127.0.0.1:8000/ws/chat/${room}/`)

    ws.onmessage = (event) => {

      const data = JSON.parse(event.data)

      if (data.history) {

        setMessages(
          data.history.map((msg) => ({
            user: msg.username,
            text: msg.message,
            time: msg.time
          }))
        )

        return
      }

      if (data.typing) {

        if (data.typing !== username) {
          setTypingUser(data.typing)
        }

        setTimeout(() => setTypingUser(""), 1500)
        return
      }

      if (data.join) {

        setSystemMessage(`${data.join} joined the chat`)
        setTimeout(() => setSystemMessage(""), 2000)
        return
      }

      setMessages((prev) => [
        ...prev,
        {
          user: data.username,
          text: data.message,
          time: data.time
        }
      ])

    }

    setSocket(ws)

    return () => ws.close()

  }, [room])


  const sendMessage = () => {

    if (socket && message !== "") {

      socket.send(
        JSON.stringify({
          message: message,
          username: username
        })
      )

      setMessage("")
    }

  }


  return (

    <div className="container mt-5">

      <div className="card shadow">

        <div className="card-header bg-dark text-white">
          Chat Room : {room}
        </div>

        <div className="card-body">

          <select
            className="form-control mb-3"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
          >

            <option value="general">General</option>
            <option value="python">Python</option>
            <option value="django">Django</option>

          </select>


          {systemMessage && (
            <div className="text-center text-muted mb-2">
              {systemMessage}
            </div>
          )}


          <div
            style={{
              height: "350px",
              overflowY: "scroll",
              border: "1px solid #ddd",
              padding: "10px",
              backgroundColor: "#f8f9fa"
            }}
          >

            {messages.map((msg, index) => (

              <div
                key={index}
                className={`mb-3 d-flex ${
                  msg.user === username
                    ? "justify-content-end"
                    : "justify-content-start"
                }`}
              >

                <div>

                  <div className="small text-muted">
                    {msg.user}
                  </div>

                  <div
                    className={`p-2 rounded ${
                      msg.user === username
                        ? "bg-primary text-white"
                        : "bg-light"
                    }`}
                  >
                    {msg.text}
                  </div>

                  <div className="small text-muted">
                    {msg.time}
                  </div>

                </div>

              </div>

            ))}

            <div ref={messagesEndRef}></div>

          </div>


          {typingUser && (
            <div className="text-muted small mt-2">
              {typingUser} is typing...
            </div>
          )}


          <div className="d-flex mt-3">

            <input
              className="form-control me-2"
              value={message}
              placeholder="Type message..."
              onChange={(e) => {

                setMessage(e.target.value)

                socket.send(
                  JSON.stringify({
                    type: "typing",
                    username: username
                  })
                )

              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage()
                }
              }}
            />

            <button
              className="btn btn-primary"
              onClick={sendMessage}
            >
              Send
            </button>

          </div>

        </div>

      </div>

    </div>

  )

}

export default Chat