import { useState, useEffect } from 'react';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { Route, Routes, Navigate, Link } from 'react-router';
import Navbar from './Navbar.jsx';
import { Footer } from './Footer.jsx';
import { ExplorePage } from './ExplorePage.jsx';
import LoginPage from './LoginPage.jsx';
import { HomePage } from './HomePage.jsx';
import ProfilePage from './ProfilePage.jsx';
import { CanvasPage } from './CanvasPage.jsx';
import { UserDetail } from './UserDetail.jsx';
import { PostIndividual } from './PostIndividual.jsx';
import { TrendingPosts } from './TrendingPosts.jsx';

function App() {
  const [currentUser, setCurrentUser] = useState('');
  const [showSignUp, setShowSignUp] = useState(false);

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user ? user.displayName : '');
    });
    return unsubscribe;
  }, []);

  return (
    <>
      <Routes>
        <Route path="/" element={ <Navigate to="/home" /> } />
        <Route path="/home" element={ <HomePage /> } />
        <Route path="/profile" element={ <ProfilePage /> } >
          <Route path=":userNameString" element={ <UserDetail/> } />
        </Route>
        <Route path="/explore" element={ <ExplorePage currentUser={currentUser}/> } />
        <Route path="/trending" element={ <TrendingPosts currentUser={currentUser} />} />
        <Route path="/post/:postID" element={<PostIndividual currentUser={currentUser} />} />
        <Route path="/login" element={ <LoginPage setCurrentUser={setCurrentUser} /> } />
        <Route path="/canvas" element={ <CanvasPage /> } />
        <Route path="*" element={ <Navigate to="/home" /> } />
      </Routes>
      <Footer />
    </>
  );
}

export default App;