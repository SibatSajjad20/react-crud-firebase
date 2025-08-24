import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";
import UserList from "./pages/UserList";
import AddUser from "./pages/AddUser";
import EditUser from "./pages/EditUser";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
function App() {
  const [user, setUser] = useState(null);
  const [showSignUp, setShowSignUp] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = () => {
    signOut(auth);
  };
  if (!user) {
    return (
      <>
        {showSignUp ? <SignUp /> : <Login />}
        <button onClick={() => setShowSignUp(!showSignUp)}>
          {showSignUp ? "Switch to Login" : "Switch to Sign Up"}
        </button>
      </>
    );
  }

  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<ProtectedRoute><UserList /></ProtectedRoute>} />
        <Route path="/add" element={<ProtectedRoute><AddUser /></ProtectedRoute>} />
        <Route path="/edit/:id" element={<ProtectedRoute><EditUser /></ProtectedRoute>} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
