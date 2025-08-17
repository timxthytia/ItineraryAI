import React, { useState } from "react"; 
import { signOut, GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "./firebase.config";
import { getDoc, setDoc, doc } from "firebase/firestore";
import googleLogo from "./images/google.png";
import globeLogo from "./images/travel.png";


export default function SignInwithGoogle() {
  const [email, setEmail] = useState(""); 
  const [password, setPassword] = useState(""); 

  function handleEmailChange(event) {
    setEmail(event.target.value); 
  }

  function handlePasswordChange(event) {
    setPassword(event.target.value); 
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      if (user) {
        // Fetch user's data
        const userDocRef = await getDoc(doc(db, "Users", user.uid));

        if (userDocRef.exists()) {
          const userData = userDocRef.data();

          if (userData.username) {
            console.log("Username exists");
            window.location.href = '/homepage';
          } else {
            console.log("Username does not exist");
            window.location.href = '/profile';
          }
        } else {
          console.error("User document does not exist");
        }
      }
    } catch (error) {
      console.log(`Error: ${error.message}`);
      alert(error.message)
    }
  };

  async function googleLogin() {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      if (user) {
        // Check if the user exists in Firestore
        const userDocRef = doc(db, "Users", user.uid); 
        const userDoc = await getDoc(userDocRef);

        if (userDoc.exists()) {
          const userData = userDoc.data();
          if (userData.username) {
            console.log("Username exists");
            window.location.href = '/homepage';
          } else {
            console.log("Username does not exist");
            window.location.href = '/profile';
          }
        } else {
          // If user does not exist, redirect back to login with an alert
          alert("Account does not exist");
          await signOut(auth);
          window.location.href = '/';
        }
      }
    } catch (error) {
      console.log(`Error: ${error.message}`);
      alert("Failed to sign in. Please try again.");
    }
  };

  return (
    <main>
      <form onSubmit={handleSubmit}>
        <div
                className="login-heading"
                style={{
                  display: "flex",
                  flexDirection: "column", 
                  alignItems: "flex-start", 
                  gap: "25px", 
                  marginBottom: "0px", 
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row", 
                    alignItems: "center", 
                    gap: "10px", 
                  }}
                >
                  <img
                    src={globeLogo}
                    alt="Logo"
                    style={{ width: "42px", height: "42px" }}
                  />
                  <h1 style={{ margin: 0,  fontWeight:740  }}>ItineraryAI</h1>
                </div>
                <h2 style={{ margin: 0, fontWeight:650 }}>Email Login</h2>
              </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
            marginBottom: "10px",
          }}
        >
          <input
            type="text"
            id="email"
            name="email"
            placeholder="Enter your email"
            value={email} 
            onChange={handleEmailChange} 
            style={{
              flex: "3.3",
            }}
          />
          <input
            type="text"
            id="password"
            name="password"
            placeholder="Enter your password"
            value={password} 
            onChange={handlePasswordChange} 
            style={{
              flex: "3.3", 
            }}
          />
          <button
            type="submit"
            style={{
              flex: "1", 
              padding: "11px 10px",
              backgroundColor: "#646cff",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              textAlign: "center",
            }}
          >
            
            Log In
          </button>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "15px 0",
          }}
        >
          <hr style={{ width: "40%", border: "1px solid #ddd" }} />
          <span style={{ margin: "0 10px", color: "#aaa" }}>OR</span>
          <hr style={{ width: "40%", border: "1px solid #ddd" }} />
        </div>
        <h2 style={{ margin: 8, fontWeight:650 }}>Google Login</h2>
        <img
          src={googleLogo}
          width={"60%"}
          style={{ cursor: "pointer" }}
          onClick={googleLogin}
        />
        <p>
        New User? <a href="/register"> Register</a>
        </p>
      </form>
    </main>
  );
}
