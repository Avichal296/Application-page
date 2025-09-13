import { BrowserRouter, Routes, Route } from "react-router-dom";
import ApplicationsTable from "./Pages/ApplicationTable";
import ApplicationDetails from "./Pages/ApplicationDetails";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ApplicationsTable />} />
        <Route path="/applications/:id" element={<ApplicationDetails />} />
      </Routes>
    </BrowserRouter>
  );
}
