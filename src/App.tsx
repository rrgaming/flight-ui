import { Route, Routes } from "react-router-dom";
import Flights from "./pages/Flights";
import Passengers from "./pages/Passengers";

const App = () => {
  return (
    <Routes>
      <Route path="/flights" element={<Flights />} />
      <Route path="/flights/:flightNumber" element={<Passengers />} />
    </Routes>
  )
}

export default App