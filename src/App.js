import React, { useState } from "react";
import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from './pages/login';
import Header from "./Mycomponent/Header";
import { Allservices } from "./Mycomponent/Allservices";
import { Fotter } from "./Mycomponent/Fotter";
import { Todositem } from "./Mycomponent/Todositem";
import About from "./pages/about";
import Exercise from "./pages/Exercise";
import Health_Topics from "./pages/Health_Topics";
import Product from "./pages/Product";
import Contact from "./pages/Contact";
import Home from "./pages/home";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  const handleLogin = (email) => {
    setIsLoggedIn(true);
    setUserEmail(email);
  };

  return (
    <Router>
      {!isLoggedIn ? (
        <Login onLogin={handleLogin} />
      ) : (
        <>
          <Header />
          <Routes>
            <Route path="/" element={
              <>
                <Allservices />
                <Todositem />
              </>
            } />
            <Route path="/about" element={<About />} />
            <Route path="/exercise" element={<Exercise />} />
             <Route path="/Health_Topics" element={<Health_Topics />} />
              <Route path="/Product" element={<Product />} />
               <Route path="/Contact" element={<Contact />} />
                <Route path="/home" element={<Home />} />
               
          </Routes>
          <Fotter />
        </>
      )}
    </Router>
  );
}

export default App;
