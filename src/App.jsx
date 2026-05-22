import Navbar from './navbar.jsx';
import { Footer } from './Footer.jsx';
import { ExplorePage } from './ExplorePage.jsx';
import LoginPage from './LoginPage.jsx';
import HeroBanner from './HeroBanner.jsx';
import ProfilePage from './ProfilePage.jsx';

function App() {
  return (
    <>
      <Navbar />
      <HeroBanner />
      <ProfilePage />
      <ExplorePage />
      <LoginPage />
      <Footer />
    </>
  );
}

export default App;