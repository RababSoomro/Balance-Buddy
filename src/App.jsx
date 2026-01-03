import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import BalanceSheet from "./pages/BalanceSheet";
import IncomeStatement from "./pages/IncomeStatement";
import About from "./pages/About";
import Home from "./pages/Home"; // Home page import
import { FiHome, FiFileText, FiBarChart2, FiInfo, FiMenu, FiX } from "react-icons/fi";
import Logo from "./assets/balance_buddy_logo.png";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/", icon: <FiHome /> },
    { name: "Balance Statement", path: "/balance-sheet", icon: <FiFileText /> },
    { name: "Income Statement", path: "/income-statement", icon: <FiBarChart2 /> },
    { name: "About", path: "/about", icon: <FiInfo /> },
  ];

  return (
    <Router>
      <div className="relative min-h-screen w-full overflow-hidden">

        {/* BACKGROUND IMAGE */}
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1665652475985-37e285aeff53?q=80&w=1631&auto=format&fit=crop&ixlib=rb-4.1.0')",
          }}
        />
        <div className="absolute inset-0 bg-black/40 z-10"></div>

        {/* DESKTOP SIDEBAR */}
        <aside className="hidden md:flex w-64 bg-black/80 backdrop-blur-md p-6 flex-col fixed h-full z-20">
          <div className="mb-10 flex justify-center">
            <img
              src={Logo}
              alt="Logo"
              className="h-28 w-auto object-contain"
            />
          </div>

          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-2 rounded transition-all
                  ${
                    isActive
                      ? "bg-purple-600 text-white"
                      : "text-white hover:bg-purple-500/40"
                  }`
                }
              >
                <span className="text-xl">{link.icon}</span>
                <span>{link.name}</span>
              </NavLink>
            ))}
          </nav>
        </aside>

        {/* HAMBURGER BUTTON */}
        <button
          className={`md:hidden fixed top-4 left-4 text-white text-3xl transition-all duration-300 ${
            sidebarOpen ? "z-0" : "z-50"
          }`}
          onClick={() => setSidebarOpen(true)}
        >
          <FiMenu />
        </button>

        {/* MOBILE SIDEBAR */}
        {sidebarOpen && (
          <>
            {/* Overlay above everything */}
            <div
              className="fixed inset-0 bg-black/60 z-40 md:hidden"
              onClick={() => setSidebarOpen(false)}
            ></div>

            <aside className="fixed inset-y-0 left-0 w-64 bg-black/90 backdrop-blur-md p-6 z-50 md:hidden">
              <div className="flex justify-between items-center mb-6">
                <img src={Logo} alt="Logo" className="h-20" />
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="text-white text-2xl"
                >
                  <FiX />
                </button>
              </div>

              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-2 rounded ${
                        isActive
                          ? "bg-purple-600 text-white"
                          : "text-white hover:bg-purple-500/40"
                      }`
                    }
                  >
                    <span className="text-xl">{link.icon}</span>
                    <span>{link.name}</span>
                  </NavLink>
                ))}
              </nav>
            </aside>
          </>
        )}

        {/* MAIN CONTENT */}
        <main className="relative z-20 ml-0 md:ml-64 p-8 text-white">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/balance-sheet" element={<BalanceSheet />} />
            <Route path="/income-statement" element={<IncomeStatement />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
