import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { ThemeProvider } from "./context/ThemeContext";
 

// Pages
import Home from "./pages/Home";
import Songs from "./pages/Songs";
import About from "./pages/About";
import Profile from "./pages/Profile";
import Feedback from "./pages/Feedback";
 
 


const App = () => {
  return (
    <ThemeProvider>
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        {/* Navigation Bar */}
        <Navbar />

        {/* Main Page Content */}
        <main className="flex-grow">
          <Routes>
             
            <Route path="/" element={<Home />} />
            <Route path="/songs" element={<Songs />} />
            <Route path="/about" element={<About />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/feedback" element={<Feedback />} />
             
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
