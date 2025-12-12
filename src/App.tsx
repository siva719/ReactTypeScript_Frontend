import React from 'react';
import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Sidebar from './Components/SideBar/Sidebar';
import Navbar from './Components/NavbarComponent/Navbar';
import Layout from './Components/LayoutComponent/Layout';
import Login from './Pages/LoginPage/Login';
import Signup from './Pages/SignupPage/Signup';

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register"  element ={<Signup />}/>

        {/* Protected Routes */}
        <Route path="/" element={<Layout />}>
          <Route path="users"  />
          <Route path="tasks"  />
          <Route path="roles" />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
