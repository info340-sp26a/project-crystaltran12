import Navbar from './navbar.jsx';
import { Footer } from './Footer.jsx';
import { ExplorePage } from './ExplorePage.jsx';
import LoginPage from './LoginPage.jsx';
import HeroBanner from './HeroBanner.jsx';

function App() {
  return (
    <>
      <Navbar title="Home" />
      <ExplorePage/>
      <Footer/>
    </>
  );
}

export default App;