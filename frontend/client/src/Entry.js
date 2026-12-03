import React, { useState } from "react";
import axios from "axios";

const Entry = () => {
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [driverName, setDriverName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newEntry = { vehicleNumber, vehicleType, driverName };

    const res = await axios.post("http://localhost:5000/entry", newEntry);

    alert("Entry Recorded! Ticket ID: " + res.data.ticketId);

    setVehicleNumber("");
    setVehicleType("");
    setDriverName("");
  };

  return (
    <div className="result-card">
      <h2>Vehicle Entry</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Vehicle Number"
          value={vehicleNumber}
          onChange={(e) => setVehicleNumber(e.target.value)}
        />
        <br />
        <br />

        <select
          value={vehicleType}
          onChange={(e) => setVehicleType(e.target.value)}
        >
          <option value="">Select Vehicle Type</option>
          <option>Car</option>
          <option>Truck</option>
          <option>Bus</option>
          <option>Motorcycle</option>
        </select>
        <br />
        <br />

        <input
          type="text"
          placeholder="Driver Name"
          value={driverName}
          onChange={(e) => setDriverName(e.target.value)}
        />
        <br />
        <br />

        <button type="submit">Register Entry</button>
      </form>
    </div>
  );
};

export default Entry;
