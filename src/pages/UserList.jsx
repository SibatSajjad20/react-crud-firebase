import React, { useEffect, useState } from "react";
import { useUsers } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

function UserList() {
  const { state, dispatch, ACTIONS } = useUsers();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5;

  useEffect(() => {
    if (state.users.length === 0) {
      const fetchUsers = async () => {
        try {
          const response = await fetch("https://jsonplaceholder.typicode.com/users");
          const users = await response.json();
          dispatch({ type: ACTIONS.SET_USERS, payload: users });
        } catch (error) {
          console.log(error);
        }
      };
      fetchUsers();
    }
  }, [state.users.length]);

  const filteredUsers = state.users.filter(user => {
    if (!searchTerm) return true;
    const searchLower = searchTerm.toLowerCase();
    return (
      user.name?.toLowerCase().includes(searchLower) ||
      user.email?.toLowerCase().includes(searchLower) ||
      user.phone?.toLowerCase().includes(searchLower)
    );
  });

  // Reset to page 1 when search term changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const startIndex = (currentPage - 1) * usersPerPage;
  const currentUsers = filteredUsers.slice(startIndex, startIndex + usersPerPage);

  const handleAddUser = () => {
    navigate("/add");
  };

  const handleEditUser = (id) => {
    navigate(`/edit/${id}`);
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this user?")) {
      return;
    }

    try {
      await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
        method: "DELETE",
      });
      dispatch({ type: ACTIONS.DELETE_USER, payload: id });
    } catch (error) {
      console.log("Error deleting user:", error);
      alert("Failed to delete user. Please try again.");
    }
  };

  const handleLogout = () => {
    signOut(auth);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h1 style={{ color: "#333" }}>Users List</h1>
        <button onClick={handleLogout} style={logoutButtonStyle}>Logout</button>
      </div>
      
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        <input
          type="text"
          placeholder="Search users by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={searchInputStyle}
        />
        <button onClick={handleAddUser} style={addButtonStyle}>ADD USER</button>
      </div>

      <div style={{ marginBottom: "20px" }}>
        {currentUsers.length > 0 ? (
          currentUsers.map((user) => (
            <div key={user.id} style={userCardStyle}>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: "0 0 10px 0", color: "#333" }}>{user.name}</h3>
                <p style={{ margin: "5px 0", color: "#666" }}>Email: {user.email}</p>
                <p style={{ margin: "5px 0", color: "#666" }}>Phone: {user.phone}</p>
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <button onClick={() => handleEditUser(user.id)} style={editButtonStyle}>Edit</button>
                <button onClick={() => handleDelete(user.id)} style={deleteButtonStyle}>Delete</button>
              </div>
            </div>
          ))
        ) : (
          <div style={{ textAlign: "center", padding: "40px", color: "#666" }}>
            {searchTerm ? `No users found matching "${searchTerm}"` : "No users available"}
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div style={paginationStyle}>
          <button 
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            style={pageButtonStyle}
          >
            Previous
          </button>
          <span style={{ margin: "0 15px", color: "#333" }}>
            Page {currentPage} of {totalPages}
          </span>
          <button 
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            style={pageButtonStyle}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

const searchInputStyle = {
  padding: "10px",
  border: "1px solid #ddd",
  borderRadius: "4px",
  fontSize: "14px",
  flex: 1,
  maxWidth: "300px"
};

const addButtonStyle = {
  padding: "10px 20px",
  backgroundColor: "#007bff",
  color: "white",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
  fontSize: "14px"
};

const logoutButtonStyle = {
  padding: "8px 16px",
  backgroundColor: "#dc3545",
  color: "white",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
  fontSize: "14px"
};

const userCardStyle = {
  border: "1px solid #ddd",
  borderRadius: "8px",
  padding: "15px",
  marginBottom: "10px",
  backgroundColor: "#f9f9f9",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
};

const editButtonStyle = {
  padding: "8px 16px",
  backgroundColor: "#28a745",
  color: "white",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
  fontSize: "12px"
};

const deleteButtonStyle = {
  padding: "8px 16px",
  backgroundColor: "#dc3545",
  color: "white",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
  fontSize: "12px"
};

const paginationStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  marginTop: "20px"
};

const pageButtonStyle = {
  padding: "8px 16px",
  backgroundColor: "#007bff",
  color: "white",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
  fontSize: "14px"
};

export default UserList;
