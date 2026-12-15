// import React from "react";
// import { Navigate, Route, Routes, useLocation } from "react-router-dom";

// import Navbar from "./Components/Navbar";
// import Home from "./Components/Home";
// import Services from "./Components/Services";
// import Welcome from "./Components/Welcome";
// import Footer from "./Components/Footer";
// import CryptoTransactions from "./Components/CryptoTransactions";
// import WhyChooseUs from "./Components/WhyChooseUs";
// import AboutUs from "./Components/AboutUs";
// import Faq from "./Components/Faq";
// import Contact from "./Components/Contact";
// import MissionSection from "./Components/MissionSection";
// import RegisterPage from "./Components/RegisterPage";
// import LoginPage from "./Components/LoginPage";
// import PlansPage from "./Components/PlansPage";
// import UserDashboard from "./Pages/UserDashboard";
// import AdminDashboard from "./Pages/AdminDashboard";

// function HomePage() {
//   return (
//     <>
//       <Home />
//       <Welcome />
//       <Services />
//       <CryptoTransactions />
//       <MissionSection />
//       <WhyChooseUs />
//     </>
//   );
// }

// function App() {
//   const { pathname } = useLocation();
//   const normalizedPath = pathname.replace(/\/+$/, "") || "/";
//   const dashboardPaths = [
//     "/account/edit",
//     "/deposit",
//     "/withdrawal",
//     "/referrals",
//     "/transactions",
//   ];
//   const isDashboardArea =
//     normalizedPath.startsWith("/dashboard") ||
//     dashboardPaths.includes(normalizedPath);
//   const isAdminArea = normalizedPath.startsWith("/admin");
//   const hidePublicChrome = isDashboardArea || isAdminArea;

//   return (
//     <>
//       {!hidePublicChrome && <Navbar />}

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/aboutus" element={<AboutUs />} />
//         <Route path="/faq" element={<Faq />} />
//         <Route path="/plans" element={<PlansPage />} />
//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route path="/register" element={<RegisterPage />} />

//         {/* All account-area URLs use the combined dashboard component. */}
//         <Route path="/dashboard" element={<UserDashboard />} />
//         <Route path="/account/edit" element={<UserDashboard />} />
//         <Route path="/deposit" element={<UserDashboard />} />
//         <Route path="/withdrawal" element={<UserDashboard />} />
//         <Route path="/referrals" element={<UserDashboard />} />
//         <Route path="/transactions" element={<UserDashboard />} />

//         <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
//         {/* AdminDashboard sections (including user management and KYC) use its internal menu. */}
//         <Route path="/admin/*" element={<AdminDashboard />} />

//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>

//       {!hidePublicChrome && <Footer />}
//     </>
//   );
// }

// export default App;

import React from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import Services from "./Components/Services";
import Welcome from "./Components/Welcome";
import Footer from "./Components/Footer";
import CryptoTransactions from "./Components/CryptoTransactions";
import WhyChooseUs from "./Components/WhyChooseUs";
import AboutUs from "./Components/AboutUs";
import Faq from "./Components/Faq";
import Contact from "./Components/Contact";
import MissionSection from "./Components/MissionSection";
import RegisterPage from "./Components/RegisterPage";
import LoginPage from "./Components/LoginPage";
import PlansPage from "./Components/PlansPage";
import UserDashboard from "./Pages/UserDashboard";
import AdminDashboard from "./Pages/AdminDashboard";

function HomePage() {
  return (
    <>
      <Home />
      <Welcome />
      <Services />
      <CryptoTransactions />
      <MissionSection />
      <WhyChooseUs />
    </>
  );
}

function App() {
  const { pathname } = useLocation();
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const dashboardPaths = [
    "/account/edit",
    "/deposit",
    "/withdrawal",
    "/referrals",
    "/transactions",
  ];
  const isDashboardArea =
    normalizedPath.startsWith("/dashboard") ||
    normalizedPath.startsWith("/deposit/confirm/") ||
    dashboardPaths.includes(normalizedPath);
  const isAdminArea = normalizedPath.startsWith("/admin");
  const hidePublicChrome = isDashboardArea || isAdminArea;

  return (
    <>
      {!hidePublicChrome && <Navbar />}

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/plans" element={<PlansPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* All account-area URLs use the combined dashboard component. */}
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/account/edit" element={<UserDashboard />} />
        <Route path="/deposit" element={<UserDashboard />} />
        <Route path="/deposit/confirm/:depositId" element={<UserDashboard />} />
        <Route path="/withdrawal" element={<UserDashboard />} />
        <Route path="/referrals" element={<UserDashboard />} />
        <Route path="/transactions" element={<UserDashboard />} />

        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        {/* AdminDashboard sections (including user management and KYC) use its internal menu. */}
        <Route path="/admin/*" element={<AdminDashboard />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {!hidePublicChrome && <Footer />}
    </>
  );
}

export default App;
