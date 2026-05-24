import { Route, Routes, Navigate, Link } from 'react-router';
import Navbar from './navbar.jsx';
import { Footer } from './Footer.jsx';
import { ExplorePage } from './ExplorePage.jsx';
import LoginPage from './LoginPage.jsx';
import HeroBanner from './HeroBanner.jsx';
import ProfilePage from './ProfilePage.jsx';
import { CanvasPage } from './CanvasPage.jsx';
import { UserDetail } from './UserDetail.jsx';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={ <Navigate to="/home" /> } />
        <Route path="/home" element={ <HeroBanner /> } />
        <Route path="/profile" element={ <ProfilePage /> } >
          <Route path=":userNameString" element={ <UserDetail/> } />
        </Route>
        <Route path="/explore" element={ <ExplorePage /> } />
        <Route path="/login" element={ <LoginPage /> } />
        <Route path="/canvas" element={ <CanvasPage /> } />
        <Route path="*" element={ <Navigate to="/home" /> } />
      </Routes>
      <Footer />
    </>
  );
}

export default App;