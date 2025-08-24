import { createContext, useContext, useReducer } from "react";

const initialState = {
  users: [],
  isLoggedIn: false,
  userRole: null,
};
const ACTIONS = {
  SET_USERS: "SET_USERS",
  ADD_USER: "ADD_USER",
  DELETE_USER: "DELETE_USER",
  EDIT_USER: "EDIT_USER",
  LOGIN: "LOGIN",
  LOGOUT: "LOGOUT",
};
//state is the current state of my app
//action is an object that descirbes what happend it has type and payload
const userReducer = (state, action) => {
  console.log("Reducer action:", action.type, action.payload); // Add this line
  switch (action.type) {
    case ACTIONS.SET_USERS:
      return { ...state, users: action.payload };
    case ACTIONS.ADD_USER:
      return { ...state, users: [...state.users, action.payload] };
    case ACTIONS.EDIT_USER:
      return {
        ...state,
        users: state.users.map((user) =>
          user.id === action.payload.id ? action.payload : user
        ),
      };
    case ACTIONS.DELETE_USER:
      return {
        ...state,
        users: state.users.filter((user) => user.id !== action.payload),
      };
    case ACTIONS.LOGIN:
      return { ...state, isLoggedIn: true, userRole:action.payload };
    case ACTIONS.LOGOUT:
      return { ...state, isLoggedIn: false, userRole: null };
    default:
      return state;
  }
};
export const userContext = createContext();

export const UserProvider = ({ children }) => {
  const [state, dispatch] = useReducer(userReducer, initialState);

  return (
    <userContext.Provider value={{ state, dispatch, ACTIONS }}>
      {children}
    </userContext.Provider>
  );
};

export const useUsers = () => {
  const context = useContext(userContext);
  if (!context) throw new Error("useUsers must be used within a UserProvider");
  return context;
};
