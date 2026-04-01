import React from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-white shadow-sm p-4 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-primary tracking-wide flex items-center gap-2">
          <span>🩺 DoctorCare</span>
        </Link>
        <div className="flex gap-2 lg:gap-6 items-center">
          <Link to="/" className="text-dark hover:text-primary transition font-medium hidden md:block">Find Doctors</Link>
          <Link to="/login" className="text-dark hover:text-primary transition font-medium ml-4">Login</Link>
          <Link to="/register" className="btn-primary">Sign Up</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
