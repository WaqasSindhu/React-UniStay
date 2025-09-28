import React from 'react';
import Login from '../components/Login';
import Signup from '../components/Signup'
import Manager from '../components/Manager';
import Navbar from '../components/Navbar';
import UniversityDetail from '../components/UniversityDetail';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<div className="flex justify-center items-center h-[100vh]">
          <Login />
        </div>
        }
        />

        <Route path="/signup" element={<div className="flex justify-center items-center h-[100vh]">
          <Signup />
        </div>
        }
        />

        <Route path="/home" element={<div className="mx-20">
          <Navbar />
          <Manager />
        </div>
        }
        />

        <Route path="/university/:universityName/:universityDescription" element={<div className="mx-20" ><Navbar /><UniversityDetail /></div>} />

      </Routes>
    </Router>
  );
};

export default App;