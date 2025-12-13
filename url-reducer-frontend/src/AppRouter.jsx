import { Route, Routes } from "react-router-dom";
import Navbar from "./components/NavBar";
import ShortenUrlPage from "./Components/DashBoard/ShortenUrlPage";
import { Toaster } from "react-hot-toast";
import Footer from "./components/Footer";
import LandingPage from "./Components/LandingPage";
import LoginPage from "./Components/LoginPage";
import AboutPage from "./Components/AboutPage";
import DashboardLayout from "./Components/DashBoard/DashboardLayout";
import ErrorPage from "./Components/ErrorPage";
import PrivateRoutes from "./PrivateRoutes";
import PricingPage from "./Components/PricingPage";
import RegisterPage from "./Components/Registerpage";


const AppRouter = () => {
  const hideHeaderFooter = location.pathname.startsWith("/s");

    return (
        <>
        {!hideHeaderFooter && <Navbar /> }
        <Toaster position='top-center'/>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/s/:url" element={<ShortenUrlPage />} />

          <Route path="/register" element={<PrivateRoutes publicPage={true}><RegisterPage /></PrivateRoutes>} />
          <Route path="/login" element={<PrivateRoutes publicPage={true}><LoginPage /></PrivateRoutes>} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/dashboard" element={ <PrivateRoutes publicPage={false}><DashboardLayout /></PrivateRoutes>} />
          <Route path="/error" element={ <ErrorPage />} />
          <Route path="*" element={ <ErrorPage message="We can't seem to find the page you're looking for"/>} />
        </Routes>
        {!hideHeaderFooter && <Footer />}
      </>
    );
}


export default AppRouter;

export const SubDomainRouter = () => {
    return (
        <Routes>
          <Route path="/:url" element={<ShortenUrlPage />} />
        </Routes>
    )
}