import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import App from './components/App.jsx'
import { BrowserRouter } from 'react-router';

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAUrRoH7O0mcnWOWvuU0pEchDYE09GbrbA",
  authDomain: "pixelboard-sp26.firebaseapp.com",
  projectId: "pixelboard-sp26",
  storageBucket: "pixelboard-sp26.firebasestorage.app",
  messagingSenderId: "661266727356",
  appId: "1:661266727356:web:ee999a38c8436fbfadabb9"
};

// Initialize Firebase
initializeApp(firebaseConfig);

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <App />
    </BrowserRouter>
)
