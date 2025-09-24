import { Suspense, useState } from "react";
import { useRoutes, Routes, Route } from "react-router-dom";
import Home from "./components/home";
import LoginForm from "./components/auth/LoginForm";
import RegisterForm from "./components/auth/RegisterForm";
import PaymentPage from "./components/PaymentPage";
import ControlDashboard from "./components/ControlDashboard";
import routes from "tempo-routes";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const handleLogin = (email: string, password: string) => {
    // Simulate authentication
    console.log('Login:', { email, password });
    setIsAuthenticated(true);
  };

  const handleRegister = (email: string, password: string, username: string) => {
    // Simulate registration
    console.log('Register:', { email, password, username });
    setIsAuthenticated(true);
  };

  const handlePayment = (paymentData: any) => {
    console.log('Payment:', paymentData);
    // Redirect to dashboard after payment
    window.location.href = '/dashboard';
  };

  return (
    <Suspense fallback={<p>Loading...</p>}>
      <>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route 
            path="/login" 
            element={
              <LoginForm 
                onLogin={handleLogin}
                onSwitchToRegister={() => setAuthMode('register')}
              />
            } 
          />
          <Route 
            path="/register" 
            element={
              <RegisterForm 
                onRegister={handleRegister}
                onSwitchToLogin={() => setAuthMode('login')}
              />
            } 
          />
          <Route 
            path="/payment" 
            element={<PaymentPage onPayment={handlePayment} />} 
          />
          <Route 
            path="/payment/:tier" 
            element={<PaymentPage onPayment={handlePayment} />} 
          />
          <Route 
            path="/dashboard" 
            element={<ControlDashboard />} 
          />
        </Routes>
        {import.meta.env.VITE_TEMPO === "true" && useRoutes(routes)}
      </>
    </Suspense>
  );
}

export default App;