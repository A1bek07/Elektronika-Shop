import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";
import React, { createContext, useContext, useEffect, useState } from "react";
import { auth } from "../Firebase";

const authContext = createContext();
export const useAuth = () => useContext(authContext);

const AuthContext = ({ children }) => {
  const [user, setUser] = useState(null);

  const GoogleProvider = new GoogleAuthProvider();

  // 🔵 GOOGLE LOGIN (FIXED ERROR HANDLING)
  async function signUpWithGoogle() {
    try {
      const res = await signInWithPopup(auth, GoogleProvider);
      setUser(res.user);
    } catch (error) {
      console.log("Google Auth Error:", error.code || error.message);
    }
  }

  // 🔵 REGISTER (FIXED)
  async function reducer(email, password) {
    try {
      if (!email || !password) {
        console.log("Email or password is empty");
        return;
      }

      const res = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password,
      );

      setUser(res.user);
    } catch (error) {
      console.log("Register Error:", error.code || error.message);
    }
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  async function logout() {
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.log("Logout Error:", error.message);
    }
  }

  const values = {
    signUpWithGoogle,
    reducer,
    user,
    logout,
  };

  return <authContext.Provider value={values}>{children}</authContext.Provider>;
};

export default AuthContext;
