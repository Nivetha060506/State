import React, { useState } from 'react'

function Toggle() {
    const [show,setShow] =useState(false);
      return (
    <div>
        <button onClick={()=>setShow(!show)}>{show ? "Login" :"Logout"}</button>
        {!show && <p>Hello MERN Stack Students😍</p>}
        {show && <p>Please Login😒</p>}
    </div>
  )
}

export default Toggle