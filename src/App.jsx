import React, { useState, createContext } from 'react'
import LoginPage from './Pages/LoginPage'
import { UserContext } from './assets/UserContext';

function App() {
    const [user, setUser] = useState({
      "imeiprezime": '',
      "email": '',
      "password": '',
      "birthdate": '',
    });

  return (
  <UserContext.Provider value={{user, setUser }}>
      <LoginPage/>
  </UserContext.Provider>
  
  )
}

export default App