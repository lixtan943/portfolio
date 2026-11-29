import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import ProjectList from './pages/projectList';
import Navigation from './components/navigation';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<ProjectList />} />
        {/* Add more routes as needed */}
      </Routes>
    </Router>
  );
}

export default App;