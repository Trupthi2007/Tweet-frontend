import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import ViewAirport from "./pages/ViewAirport";
import ViewFlight from "./pages/ViewFlight";
import BookFlight from "./pages/BookFlight";
import About from "./pages/About";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
             <Route path="/about" element={<About />} />
        <Route path="/airports" element={<ViewAirport />} />
        <Route path="/flights" element={<ViewFlight />} />
        <Route path="/book" element={<BookFlight />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;