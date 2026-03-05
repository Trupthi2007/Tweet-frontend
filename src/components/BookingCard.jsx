export default function BookingCard({ booking }) {
  return (
    <div className="card">
      <h3>{booking.flight.airline}</h3>
      <p>Status: {booking.status}</p>
      <p>Seats: {booking.seats}</p>
    </div>
  );
}