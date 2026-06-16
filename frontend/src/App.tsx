import './App.css'
import { useEffect, useRef, useState } from 'react'
function App() {
const inputRef = useRef<HTMLInputElement>(null); 
const [socket, setSocket] = useState<WebSocket>() ; 
const [message, setmessage] = useState<string[]>([]);

function handler(){
  if(!socket){
    return ; 
  }else{
    const val = inputRef.current?.value ?? ""
    socket.send(val); 
  }
}

useEffect(()=>{
  const newWebsocket = new WebSocket("ws://localhost:8080"); 
  newWebsocket.onopen = ()=>{
    console.log("Connection established") ; 
  }
  newWebsocket.onmessage = (message)=>{
    setmessage((prev)=>[...prev, message.data])
  }
  setSocket(newWebsocket); 
  return ()=>{
    newWebsocket.close(); 
  }
},[])

  return (

    <>
    <div style={{marginTop:"20px", textAlign: 'left'}}>
        <h3>Logs</h3>
      <ul>
        {message.map((item,id)=>(
          <li key={id}>{item}</li>
        ))}
      </ul>
    </div>
      <div>
        <label htmlFor="utext">Likh lo abb sharmao mat</label>
        <input type="text"  id='utext' ref={inputRef}/>
        <button onClick={handler}>Submit</button>
      </div>
    </>
  )
}

export default App
