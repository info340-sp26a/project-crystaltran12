import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { getDatabase, ref, push as firebasePush } from 'firebase/database';
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";

import NavBar from "./ProfilePage";

export function Signup(props) {
  const {setCurrentUser} = props;

  const [name, setName] = useState("");
  const [location, setLoction] = useState("")
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [avatar, setAvatar] = useState("/img/profile_pic.png");

  const [message, setMessage] = useState("");

  const navigate = useNavigate();
  const auth = getAuth();

  const handleSignUp = (event) => {
    event.preventDefault();

    createUserWithEmailAndPassword(auth, email, password)
      .then(() => {
        addUser();
        setCurrentUser(username);
        setMessage("Account created successfully.");
        navigate("/profile"+username);
      })
      .catch((error) => {
        setMessage(error.message);
      });
  };

  function addUser() {
      const newUser = {
          name: name,
          username: username,
          joinDate: Date.now(),
          profilePic: avatar,
          bio: "",
          location: location,
          coverPhoto: ""
      }

      const db = getDatabase();
      const userRef = ref(db, "users");
      firebasePush(userRef, newUser);
  }

    return (
    <>
        <NavBar title="Create Account"/>
        <div className="auth-container">
        <section className="auth-box">
          <h2>Sign Up</h2>

          <form onSubmit={handleSignUp}>
            <label htmlFor="signup-name">Name</label>
            <input
              id="signup-name"
              type="text"
              value={name}
              onChange={(event) => setSignupName(event.target.value)}
              placeholder="Displayed name"
            />

            <label htmlFor="signup-location">Location</label>
            <input
              id="signup-location"
              type="text"
              value={location}
              onChange={(event) => setSignupLocation(event.target.value)}
              placeholder="City, State"
            />

            <label htmlFor="signup-username">Username</label>
            <input
              id="signup-username"
              type="text"
              value={username}
              onChange={(event) => setSignupUsername(event.target.value)}
              placeholder="Create unique username"
            />

            <label htmlFor="signup-email">Email</label>
            <input
              id="signup-email"
              type="email"
              value={email}
              onChange={(event) => setSignupEmail(event.target.value)}
              placeholder="Enter your email"
            />

            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              type="password"
              value={password}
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
        </div>

        <p>{message}</p>
    </>
    )
}