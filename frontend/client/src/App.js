import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Entry from "./Entry.js";
import Exit from "./Exit.js";
import TransactionList from "./TransactionList";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="header">Tollgate Entry Management System</div>
      <div className="navbar">
        <Link to="/entry">Entry</Link>
        <Link to="/exit">Exit</Link>
        <Link to="/transactions">All Transactions</Link>
      </div>
      <div className="container">
        <Routes>
          <Route path="/entry" element={<Entry />} />
          <Route path="/exit" element={<Exit />} />
          <Route path="/transactions" element={<TransactionList />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
