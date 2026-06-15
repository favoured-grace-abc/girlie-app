import { createContext, useContext, useState, useEffect } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  updateProfile as firebaseUpdateProfile,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence,
} from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { auth, db } from "../../firebase";
import toast from "react-hot-toast";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setPersistence(auth, browserLocalPersistence).catch(() => {});

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          id: firebaseUser.uid,
          name: firebaseUser.displayName || "User",
          email: firebaseUser.email,
          role: "customer",
        });
        setLoading(false);

        getDoc(doc(db, "users", firebaseUser.uid))
          .then((userDoc) => {
            if (userDoc.exists()) {
              setUser({ id: firebaseUser.uid, ...userDoc.data() });
            }
          })
          .catch(() => {});
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const signup = async (data) => {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      data.email,
      data.password,
    );
    if (data.name) {
      await firebaseUpdateProfile(userCredential.user, { displayName: data.name });
    }
    const userData = {
      name: data.name || "User",
      email: data.email,
      role: data.role || "customer",
    };
    await setDoc(doc(db, "users", userCredential.user.uid), userData);
    setUser({ id: userCredential.user.uid, ...userData });
    toast.success("Account created! Welcome!");
    return userData;
  };

  const login = async (data) => {
    await setPersistence(auth, browserLocalPersistence);
    await signInWithEmailAndPassword(auth, data.email, data.password);
    toast.success("Welcome back!");
  };

  const googleLogin = async () => {
    const provider = new GoogleAuthProvider();
    await setPersistence(auth, browserLocalPersistence);
    const result = await signInWithPopup(auth, provider);
    const userDoc = await getDoc(doc(db, "users", result.user.uid));
    if (!userDoc.exists()) {
      const userData = {
        name: result.user.displayName || "User",
        email: result.user.email,
        role: "customer",
      };
      await setDoc(doc(db, "users", result.user.uid), userData);
    }
    toast.success("Signed in with Google!");
  };

  const updateUserProfile = async (data) => {
    if (!user) throw new Error("No user logged in");
    const updates = {};
    if (data.name) {
      await firebaseUpdateProfile(auth.currentUser, { displayName: data.name });
      updates.name = data.name;
    }
    if (data.phone !== undefined) updates.phone = data.phone;
    if (data.address !== undefined) updates.address = data.address;
    if (data.photo !== undefined) updates.photo = data.photo;
    if (Object.keys(updates).length > 0) {
      await updateDoc(doc(db, "users", user.id), updates);
      setUser((prev) => ({ ...prev, ...updates }));
    }
    toast.success("Profile updated!");
  };

  const logout = async () => {
    await signOut(auth);
    toast.success("Logged out");
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, signup, login, googleLogin, updateUserProfile, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
