import React from 'react'

function Login() {
    const isLoggedIn = false;
  return (
    <div>
        {isLoggedIn ? "Welcome /user!!": "Please Log in"}
        
    </div>
  )
}

export default Login