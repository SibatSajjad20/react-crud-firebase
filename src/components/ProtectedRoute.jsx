import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import Login from "./Login";
import SignUp from "./SignUp";

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const [showSignUp, setShowSignUp] = useState(false);

  if (loading) {
    return <div>LOADING....</div>;
  }

  if (!user) {
    return (
      <div style={{ position: "relative" }}>
        {showSignUp ? <SignUp /> : <Login />}
        <div style={toggleContainerStyle}>
          <button onClick={() => setShowSignUp(!showSignUp)} style={toggleButtonStyle}>
            {showSignUp ? "Switch to Login" : "Switch to Sign Up"}
          </button>
        </div>
      </div>
    );
  }

  return children;
}

const toggleContainerStyle = {
  position: "absolute",
  bottom: "20px",
  left: "50%",
  transform: "translateX(-50%)"
};

const toggleButtonStyle = {
  padding: "10px 20px",
  backgroundColor: "#6c757d",
  color: "white",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
  fontSize: "14px"
};

export default ProtectedRoute;
