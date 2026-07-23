import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, FacebookAuthProvider } from "firebase/auth";

// TODO: Replace with your actual Firebase configuration
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

export const isMock = firebaseConfig.apiKey === "YOUR_API_KEY";

let app, auth, googleProvider, facebookProvider;

if (!isMock) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  googleProvider = new GoogleAuthProvider();
  facebookProvider = new FacebookAuthProvider();
} else {
  console.warn("Using mock Firebase configuration. Replace with real keys in firebase.js");
  auth = {
    isMock: true,
    currentUser: null,
    onAuthStateChanged: (cb) => {
      setTimeout(() => cb(null), 100);
      return () => {};
    },
    signOut: async () => console.log("Mock signed out")
  };
  googleProvider = {};
  facebookProvider = {};
}

export { auth, googleProvider, facebookProvider };
