import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ListMenu from './components/LeftMenu/LeftMenu';
import RightMenu from './components/RightMenu/RightMenu';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Login from './components/Login/Login';
import Signup from './components/Signup/Signup';
import ForgotPassword from './components/ForgotPassword/ForgotPassword';
import Admin from './components/Admin/Admin';

const MainLayout: React.FC<{ isSidebarCollapsed: boolean, toggleSidebar: () => void }> = ({ isSidebarCollapsed, toggleSidebar }) => (
  <div className="row h-100 mt-3">
    <div className={`${isSidebarCollapsed ? 'col-1' : 'col-md-3'} transition-all`}>
      <ListMenu isCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar} />
    </div>
    <div className={`${isSidebarCollapsed ? 'col-11' : 'col-md-9'} transition-all`}>
      <RightMenu />
    </div>
  </div>
);

const App: React.FC = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <Router>
      <div className="App d-flex flex-column min-vh-100">
        <Header />
        <div className="container-fluid flex-grow-1">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/home" element={<MainLayout isSidebarCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar} />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
