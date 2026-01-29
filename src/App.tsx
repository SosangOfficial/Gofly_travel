import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home'; 
import Navbar from './components/Navbar';

function App() {
  return (
    <Router>
      {/* Keeping the Navbar outside of Routes so it stays sticky on every page */}
      <Navbar /> 

      <Routes>
        {/* Main landing page entry point */}
        <Route path="/" element={<Home />} />
        
        {/* We can drop more routes here as we build out the other pages */}
      </Routes>

      {/* Footer will go here once the component is extracted from Home */}
      {/* <Footer /> */}
    </Router>
  );
}

export default App;