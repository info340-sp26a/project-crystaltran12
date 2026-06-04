import { useState } from "react";
import { useNavigate } from "react-router";
import { getAuth } from "firebase/auth";
import { signInWithEmailAndPassword } from "firebase/auth";

import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";

import Navbar from "./Navbar";
export default function LoginPage() {
  return (
    const [loginEmail, setLoginEmail] = useState("");
const [loginPassword, setLoginPassword] = useState("");
const [signupUsername, setSignupUsername] = useState("");
const [signupEmail, setSignupEmail] = useState("");
const [signupPassword, setSignupPassword] = useState("");
const [avatar, setAvatar] = useState("/img/profile_pic.png");
const [message, setMessage] = useState("");

const navigate = useNavigate();
const auth = getAuth();
    <>
      <Navbar title="Log In"/>
      <main className="auth-container">

        <section className="auth-box">
          <h2>Login</h2>

          <form>
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              placeholder="Enter your email"
            />

            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              placeholder="Enter your password"
            />

            <button type="submit">Login</button>
          </form>
        </section>

        <section className="auth-box">
          <h2>Sign Up</h2>

          <form>
            <label htmlFor="signup-username">Username</label>
            <input
              id="signup-username"
              type="text"
              placeholder="Choose a username"
            />

            <label htmlFor="signup-email">Email</label>
            <input
              id="signup-email"
              type="email"
              placeholder="Enter your email"
            />

            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              type="password"
              placeholder="Create a password"
            />

            <button type="submit">Sign Up</button>
          </form>
        </section>

      </main>
    </>
  );
}
const handleLogin = (event) => {
  event.preventDefault();

  signInWithEmailAndPassword(auth, loginEmail, loginPassword)
    .then(() => {
      setMessage("Logged in successfully.");
      navigate("/profile");
    })
    .catch((error) => {
      setMessage(error.message);
    });
};

const handleSignUp = (event) => {
  event.preventDefault();

  createUserWithEmailAndPassword(auth, signupEmail, signupPassword)
    .then((userCredential) => {
      return updateProfile(userCredential.user, {
        displayName: signupUsername,
        photoURL: avatar
      });
    })
    .then(() => {
      setMessage("Account created successfully.");
      navigate("/profile");
    })
    .catch((error) => {
      setMessage(error.message);
    });
};
<form onSubmit={handleSignUp}></form>