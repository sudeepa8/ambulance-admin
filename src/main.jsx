import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import Dashboard from "./pages/Dashboard"; // correct path
import "antd/dist/reset.css";
import Driver from "./pages/driver"; // correct path
import Booking from "./pages/booking"; // correct path
import Ambulance from "./pages/ambulance"; // correct path


import UserPage from "./pages/UserPage";
ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/driver" element={<Driver />} />
      <Route path="/users" element={<UserPage />} />
      <Route path="/booking" element={<Booking />} />
       <Route path="/ambulance" element={<Ambulance />} />
   
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  </BrowserRouter>
);
