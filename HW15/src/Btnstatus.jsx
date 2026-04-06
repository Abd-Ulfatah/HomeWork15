import React from 'react'

const Btnstatus = ({name = 'Gaust' , isLoginedIn = false}) => {
 
  return (
    <div>
       <h1>Welcome Ms. {name}</h1>
        <button>{isLoginedIn ? 'Logout' : 'Login'}</button>
    </div>
  )
}

export default Btnstatus
