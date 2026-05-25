import Navbar from "./Navbar";
export default function LoginPage() {
  return (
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