import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import Incentives from "./pages/Incentives"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/incentives" element={<Incentives />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
