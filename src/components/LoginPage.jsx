import { useState } from "react";
import { useNavigate } from "react-router";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile
} from "firebase/auth";
import {
  getDatabase,
  ref,
  set,
  get,
  query,
  orderByChild,
  equalTo
} from "firebase/database";

import Navbar from "./Navbar";

export default function LoginPage({ setCurrentUser }) {
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [signupName, setSignupName] = useState("");
  const [signupUsername, setSignupUsername] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [avatar, setAvatar] = useState("/img/profile_pic.png");
  const [bio, setBio] = useState("No Bio Yet");
  const [location, setLocation] = useState("No location set");

  const [message, setMessage] = useState("");
  const [showSignUp, setShowSignUp] = useState(false);

  const navigate = useNavigate();
  const auth = getAuth();
  const db = getDatabase();

  const handleLogin = (event) => {
    event.preventDefault();

    signInWithEmailAndPassword(auth, loginEmail, loginPassword)
      .then((userCredential) => {
        const userRef = ref(db, "users/" + userCredential.user.uid);

        return get(userRef).then((snapshot) => {
          if (snapshot.exists()) {
            const userData = snapshot.val();
            setCurrentUser(userData.username);
            setMessage("Logged in successfully.");
            navigate("/profile/" + userData.username);
          } else {
            setMessage("No profile found for this account.");
          }
        });
      })
      .catch((error) => {
        setMessage("No account found. Please create an account.");
        setShowSignUp(true);
      });
  };

  const handleSignUp = (event) => {
    event.preventDefault();

    const usersRef = ref(db, "users");
    const usernameQuery = query(
      usersRef,
      orderByChild("username"),
      equalTo(signupUsername)
    );

    get(usernameQuery)
      .then((snapshot) => {
        if (snapshot.exists()) {
          setMessage("That username is already taken.");
          return;
        }

        return createUserWithEmailAndPassword(
          auth,
          signupEmail,
          signupPassword
        ).then((userCredential) => {
          const user = userCredential.user;

          const userObj = {
            uid: user.uid,
            name: signupName,
            username: signupUsername,
            email: signupEmail,
            avatar: avatar,
            bio: bio,
            location: location,
            coverPhoto: "img/cover.jpg",
            joined: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })
      };

          return updateProfile(user, {
            displayName: signupUsername,
            photoURL: avatar
          }).then(() => {
            const userRef = ref(db, "users/" + user.uid);

            return set(userRef, userObj).then(() => {
              setCurrentUser(userObj.username);
              setMessage("Account created successfully.");
              navigate("/profile/" + userObj.username);
            });
          });
        });
      })
      .catch((error) => {
        setMessage(error.message);
      });
  };

  return (
    <>
      <Navbar title="Log In" />

      <main className="auth-container single-auth-container">
        {!showSignUp && (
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
        )}

        {showSignUp && (
          <section className="auth-box">
            <h2>Create Account</h2>

            <form onSubmit={handleSignUp}>
              <label htmlFor="signup-name">Name</label>
              <input
                id="signup-name"
                type="text"
                value={signupName}
                onChange={(event) => setSignupName(event.target.value)}
                placeholder="Choose your displayed name"
              />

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

              <button type="submit">Create Account</button>
            </form>
          </section>
        )}

        {message && <p>{message}</p>}
      </main>
    </>
  );
}
