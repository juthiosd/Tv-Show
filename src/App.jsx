import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home/Home';
import Movies from './Pages/Movies'; 
import Sidebar from './Components/Sidebar';
import Footer from './Components/Footer'; 

function App() {
  return (
    <Router>
      <div className="flex bg-[#141414] min-h-screen text-white">
        <Sidebar /> 
        <div className="flex-1 overflow-x-hidden">
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/movies" element={<Movies />} />
          </Routes>
          <Footer/> 
        </div>
      </div>
    </Router>
  );
}