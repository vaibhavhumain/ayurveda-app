import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Doctor from "../pages/Doctor";
import Medicine from "../pages/Medicine";
import Yoga from "../pages/Yoga";
import Diet from "../pages/Diet";
import Wellness from "../pages/Wellness";
import Profile from "../pages/Profile";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctor" element={<Doctor />} />
        <Route path="/medicine" element={<Medicine />} />
        <Route path="/yoga" element={<Yoga />} />
        <Route path="/diet" element={<Diet />} />
        <Route path="/wellness" element={<Wellness />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;