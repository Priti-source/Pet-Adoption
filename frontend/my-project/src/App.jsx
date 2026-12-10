import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/NavBar/Navbar";
import Home from "./Components/Home/home";
import Contact from "./Components/Contact/Contact";
import Footer from "./Components/Footer/Footer";
import AdoptForm from "./Components/AdoptForm/AdoptForm";
import Services from "./Components/Services/Services";
import Pets from "./Components/Pets/Pets";
import AdminLogin from "./Components/AdminPanel/AdminLogin";
import Login from "./Components/Login/Login";
import Signup from "./Components/SignUp/Signup";
import './App.css';
import ProtectedRoute from "./Components/ProtectedRoute.jsx";
import UserDashboard from "./Components/Dashbord/UserDashbord.jsx";
import Profile from "./Components/Profile/Profile.jsx";


const Layout = ({ children }) => (
  <>
    <Navbar title="PawFinds" />
    {children}
    <Footer title="PawFinds" />
  </>
);


const App = () => {
  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={
            <Layout>
              <Home description="Ensure you are fully prepared to provide proper care and attention to your pet before welcoming them into your home." />
            </Layout>
          } 
        />
        <Route 
          path="/services" 
          element={
            <ProtectedRoute>
            <Layout>
              <Services />
            </Layout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/contact" 
          element={
           
              <Contact />
          } 
        />
        <Route 
          path="/adopt-form" 
          element={
            <Layout>
              <AdoptForm />
            </Layout>
          } 
        />
        <Route 
          path="/pets" 
          element={
            <ProtectedRoute>
            <Layout>
              <Pets />
            </Layout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin" 
          element={<AdminLogin />} 
        />
        <Route 
        path="/login" 
        element={
        <Layout>
          <Login />
          </Layout>
        }/>

        <Route 
        path="/signup" 
        element={
        <Layout>
          <Signup />
        </Layout>
        }
        />
        <Route path="/profile" element={
<ProtectedRoute>
<Layout>
<Profile />
</Layout>
</ProtectedRoute>
}/>
        <Route 
path="/dashboard" 
element={
<ProtectedRoute>
<Layout>
<UserDashboard/>
</Layout>
</ProtectedRoute>
}
/>
        
        </Routes>
        
    </Router>
  );
};
export default App;