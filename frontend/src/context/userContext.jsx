import React, { createContext } from 'react'
export const userDataContext = createContext()
const userContext = ({children}) => {

    const serverurl = "http://localhost:5000"
    const value ={
        serverurl
    }
  return (
    <div>
      <userDataContext.Provider value={value}>
        {children}
      </userDataContext.Provider>
    </div>
  )
}

export default userContext
