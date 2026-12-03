import React, { useEffect, useState } from "react";
import axios from "axios";

const TransactionList = () => {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/transactions").then((res) => {
      setTransactions(res.data.data);
    });
  }, []);

  return (
    <div>
      <h2>All Transactions</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Ticket ID</th>
            <th>Vehicle No</th>
            <th>Type</th>
            <th>Driver</th>
            <th>Fee</th>
            <th>Status</th>
            <th>Payment</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t._id}>
              <td>{t.ticketId}</td>
              <td>{t.vehicleNumber}</td>
              <td>{t.vehicleType}</td>
              <td>{t.driverName}</td>
              <td>₹{t.tollFee}</td>
              <td>{t.status}</td>
              <td>{t.paymentStatus}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionList;
