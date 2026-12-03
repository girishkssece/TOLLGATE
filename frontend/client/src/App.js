import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Entry from "./Entry.js";
import Exit from "./Exit.js";
import TransactionList from "./TransactionList";
import "./App.css";
import Login from "./Login";
import Register from "./Register";
import Main from "./Main";

function App() {
  return (
    <BrowserRouter>
      <div className="header">Tollgate Entry Management System</div>
      <div className="navbar">
        <Link to="/entry">Entry</Link>
        <Link to="/exit">Exit</Link>
        <Link to="/transactions">All Transactions</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </div>
      <div className="container">
        <Routes>
          <Route
            path="/entry"
            element={
              <Main>
                <Entry />
              </Main>
            }
          />
          <Route
            path="/exit"
            element={
              <Main>
                <Exit />
              </Main>
            }
          />
          <Route
            path="/transactions"
            element={
              <Main>
                <TransactionList />
              </Main>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
