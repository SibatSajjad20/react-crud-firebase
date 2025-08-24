import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useUsers } from "../context/UserContext";
function UserForm() {
  const { state, dispatch, ACTIONS } = useUsers();
  const navigate = useNavigate();
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [errors, setErrors] = useState({});
  const isEdit = Boolean(id);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) newErrors.phone = "Phone must be 10 digits";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  useEffect(() => {
    if (isEdit) {
      const user = state.users.find((user) => user.id === parseInt(id));
      if (user) {
        setFormData({
          name: user.name,
          email: user.email,
          phone: user.phone,
        });
      }
    }
  }, [id, state.users, isEdit]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (errors[e.target.name]) {
      setErrors({...errors, [e.target.name]: ''});
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (isEdit) {
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        const updatedUser = await response.json();
        dispatch({ type: ACTIONS.EDIT_USER, payload: updatedUser });
        navigate("/");
      } catch (error) {
        alert("Failed to update user. Please try again.");
      }
    } else {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        const newUser = await response.json();
        dispatch({ type: ACTIONS.ADD_USER, payload: newUser });
        navigate("/");
      } catch (error) {
        alert("Failed to add user. Please try again.");
      }
    }
  };


  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>{isEdit ? "Edit User" : "Add User"}</h1>
      <form onSubmit={handleSubmit} style={formStyle}>
        <div style={fieldStyle}>
          <label style={labelStyle}>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            style={inputStyle}
          />
          {errors.name && <span style={errorStyle}>{errors.name}</span>}
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={inputStyle}
          />
          {errors.email && <span style={errorStyle}>{errors.email}</span>}
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Phone:</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            style={inputStyle}
          />
          {errors.phone && <span style={errorStyle}>{errors.phone}</span>}
        </div>
        <div style={buttonGroupStyle}>
          <button type="submit" style={submitButtonStyle}>{isEdit ? "Update" : "Add"} User</button>
          <button type="button" onClick={() => navigate("/")} style={cancelButtonStyle}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

const containerStyle = {
  padding: "20px",
  maxWidth: "500px",
  margin: "0 auto",
  fontFamily: "Arial, sans-serif"
};

const titleStyle = {
  color: "#333",
  textAlign: "center",
  marginBottom: "30px"
};

const formStyle = {
  backgroundColor: "#f9f9f9",
  padding: "30px",
  borderRadius: "8px",
  border: "1px solid #ddd"
};

const fieldStyle = {
  marginBottom: "20px"
};

const labelStyle = {
  display: "block",
  marginBottom: "5px",
  color: "#333",
  fontWeight: "bold"
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  border: "1px solid #ddd",
  borderRadius: "4px",
  fontSize: "14px",
  boxSizing: "border-box"
};

const errorStyle = {
  color: "#dc3545",
  fontSize: "12px",
  marginTop: "5px",
  display: "block"
};

const buttonGroupStyle = {
  display: "flex",
  gap: "10px",
  marginTop: "30px"
};

const submitButtonStyle = {
  flex: 1,
  padding: "12px",
  backgroundColor: "#007bff",
  color: "white",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
  fontSize: "16px"
};

const cancelButtonStyle = {
  flex: 1,
  padding: "12px",
  backgroundColor: "#6c757d",
  color: "white",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
  fontSize: "16px"
};


export default UserForm;
