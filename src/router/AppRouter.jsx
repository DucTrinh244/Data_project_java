import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import PackageDetail from '../pages/PackageDetail';
import MySubscriptions from '../pages/MySubscriptions';

const AppRouter = () => {
  return (
    <Router>
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/package/:id" element={<PackageDetail />} />
          <Route path="/my-subscriptions" element={<MySubscriptions />} />
        </Routes>
      </div>
    </Router>
  );
};

export default AppRouter;
