import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import LoginPage from "./Pages/LoginPage";

const root = document.getElementById("root");
createRoot(root).render(
    <StrictMode>
        <LoginPage/>
    </StrictMode>
)






