import { useState } from "react";
import { useNavigate } from "react-router";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";

import Navbar from "./Navbar";

export default function LoginPage() {
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [signupUsername, setSignupUsername] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [avatar, setAvatar] = useState("/img/profile_pic.png");

  const [message, setMessage] = useState("");

  const navigate = useNavigate();
  const auth = getAuth();

  const handleLogin = (event) => {
    event.preventDefault();

    signInWithEmailAndPassword(auth, loginEmail, loginPassword)
      .then((userCredential) => {
        setMessage("Logged in successfully.");
        navigate("/profile/" + userCredential.user.displayName);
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
        navigate("/profile/" + signupUsername);
      })
      .catch((error) => {
        setMessage(error.message);
      });
  };

  return (
    <>
      <Navbar title="Log In" />

      <main className="auth-container">
        <section className="auth-box">
          <h2>Login</h2>

          <form onSubmit={handleLogin}>
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              value={loginEmail}
              onChange={(event) => setLoginEmail(event.target.value)}
              placeholder="Enter your email"
            />

            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              value={loginPassword}
              onChange={(event) => setLoginPassword(event.target.value)}
              placeholder="Enter your password"
            />

            <button type="submit">Login</button>
          </form>
        </section>

        <section className="auth-box">
          <h2>Sign Up</h2>

          <form onSubmit={handleSignUp}>
            <label htmlFor="signup-username">Username</label>
            <input
              id="signup-username"
              type="text"
              value={signupUsername}
              onChange={(event) => setSignupUsername(event.target.value)}
              placeholder="Choose a username"
            />

            <label htmlFor="signup-email">Email</label>
            <input
              id="signup-email"
              type="email"
              value={signupEmail}
              onChange={(event) => setSignupEmail(event.target.value)}
              placeholder="Enter your email"
            />

            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              type="password"
              value={signupPassword}
              onChange={(event) => setSignupPassword(event.target.value)}
              placeholder="Create a password"
            />

            <label htmlFor="avatar-select">Choose an avatar</label>
            <select
              id="avatar-select"
              value={avatar}
              onChange={(event) => setAvatar(event.target.value)}
            >
              <option value="/img/profile_pic.png">Default profile</option>
              <option value="/img/dino-pixel.png">Dino</option>
              <option value="/img/lucky-block.png">Lucky block</option>
            </select>

            <button type="submit">Sign Up</button>
          </form>
        </section>

        <p>{message}</p>
      </main>
    </>
  );
}