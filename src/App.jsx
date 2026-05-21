import Navbar from './navbar.jsx';
import { Footer } from './Footer.jsx';
import { ExplorePage } from './ExplorePage.jsx';
import LoginPage from './LoginPage.jsx';

function App() {
  return (
    <>
      <Navbar title="Home" />
      <Footer/>
      <LoginPage />
    </>
  );
}

export default App;