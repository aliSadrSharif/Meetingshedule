import { BrowserRouter, Routes, Route } from "react-router";
import Schedule from "./pages/Schedule";
import Status from "./pages/Status";
import Redirect from "./Redirect";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Redirect />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/schedule/:id" element={<Schedule />} />
        <Route path="/status" element={<Status />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
