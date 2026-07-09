import React, { useState, createContext } from "react";
import LoginPage from "./Pages/LoginPage";
import { UserContext } from "./Context/UserContext";

function App() {
  const [user, setUser] = useState({
    personalData: {
      imeiprezime: "",
      email: "",
      password: "",
      birthdate: "",
    },
    schoolData: {
      skola: "",
      smjer: "",
      razred: "",
      grad: "",
    },
    oMeni: {
      slika: "",
      textOMeni: "",
    },
  });

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <LoginPage />
    </UserContext.Provider>
  );
}

export default App;
