export default function AirportCard({ airport }) {
  return (
    <div className="card">
      <h3>{airport.name}</h3>
      <p>{airport.city}</p>
      <p>{airport.code}</p>
    </div>
  );
}