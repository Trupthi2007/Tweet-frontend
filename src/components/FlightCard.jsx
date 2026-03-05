import { Link } from "react-router-dom";

export default function FlightCard({ flight }) {
  return (
    <div className="card">
      <h3>{flight.airline}</h3>
      <p>{flight.from} → {flight.to}</p>
      <p>₹ {flight.price}</p>
      <Link to={`/book/${flight._id}`}>Book Now</Link>
    </div>
  );
}