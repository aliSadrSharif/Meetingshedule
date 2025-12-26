import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import Schedule from "./pages/Schedule";
import Status from "./pages/Status";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/schedule" replace />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/schedule/:id" element={<Schedule />} />
        <Route path="/status/:id" element={<Status />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
