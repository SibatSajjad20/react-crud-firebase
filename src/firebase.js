import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAU2wF42GyZb_QOruFSdPYpU1rMM3mzXn4",
  authDomain: "reactfirebaseauth-ad0b6.firebaseapp.com",
  projectId: "reactfirebaseauth-ad0b6",
  storageBucket: "reactfirebaseauth-ad0b6.firebasestorage.app",
  messagingSenderId: "316266577882",
  appId: "1:316266577882:web:af2b72260ad7e771398ae3"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
