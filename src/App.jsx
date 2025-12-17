import { BrowserRouter, Route, Routes } from "react-router-dom";
import { About } from "./pages/About";
import { Dashboard } from "./pages/Dashboard";
import { Image } from "./pages/Image";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
        <Route path="/img" element={<Image />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
