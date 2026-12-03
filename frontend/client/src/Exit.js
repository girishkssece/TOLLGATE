import React, { useState } from "react";
import axios from "axios";

const Exit = () => {
  const [ticketId, setTicketId] = useState("");
  const [exitData, setExitData] = useState(null);
  const [balance, setBalance] = useState("");
  const [remaining, setRemaining] = useState(null);

  const handleExit = async (e) => {
    e.preventDefault();

    const res = await axios.put(`http://localhost:5000/exit/${ticketId}`);
    console.log("Response:", res.data);
    setExitData(res.data.data);

    setTicketId("");
  };

  return (
    <div>
      <h2>Vehicle Exit</h2>
      <form onSubmit={handleExit}>
        <input
          type="text"
          placeholder="Enter Ticket ID"
          value={ticketId}
          onChange={(e) => setTicketId(e.target.value)}
        />
        <br />
        <br />
        <button type="submit">Process Exit</button>
      </form>

      <button
        type="button"
        onClick={() => {
          setExitData(null);
          setRemaining(null);
          setBalance("");
        }}
      >
        Clear
      </button>

      {exitData && (
        <div className="result-card">
          <h3>Exit Details</h3>
          <p>Ticket ID: {exitData.ticketId}</p>
          <p>Vehicle No: {exitData.vehicleNumber}</p>
          <p>Type: {exitData.vehicleType}</p>
          <p>Driver: {exitData.driverName}</p>
          <p>Fee: ₹{exitData.tollFee}</p>
          <p>Status: {exitData.status}</p>
          <p>Payment: {exitData.paymentStatus}</p>

          <br />
          <input
            type="number"
            placeholder="Enter your balance ₹"
            value={balance}
            onChange={(e) => setBalance(e.target.value)}
          />
          <br />
          <br />
          <button
            type="button"
            onClick={() => {
              if (balance >= exitData.tollFee) {
                setRemaining(balance - exitData.tollFee);
              } else {
                alert("Insufficient balance! Please add more funds.");
              }
            }}
          >
            Pay Now ₹{exitData.tollFee}
          </button>

          {remaining !== null && (
            <p className="success">
              ✅ Payment Successful! Remaining Balance:{" "}
              <strong>₹{remaining}</strong>
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default Exit;
