import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import React from 'react';
import './App.css';

/* =====Importing==== */
import Login from './pages/login';
import AdminDashboard from './admin/admin-dashboard';
import ManageStaff from './admin/manage-staff';
import ManageOwner from './admin/manage-owner';
import ManageLand from './admin/manage-land';
import StaffDashboard from './staff/staff-dashboard';
import LandRegistration from './staff/register-land';
import RegisteredLand from './staff/registered-land';
import LandOwner from './staff/land-owner';
import OwnerDashboard from './owner/owner-dashboard';
import LandList from './owner/land-list';



function App() {
  return (
    <Router>
      <Routes>

        {/* =====Admin Dashboard Start===== */}
        <Route path="/" element={<Login />} />
        <Route path="/admin/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin/manage-staff" element={<ManageStaff />} />
        <Route path="/admin/manage-owner" element={<ManageOwner />} />
        <Route path='/admin/manage-land' element= {<ManageLand/>}/>

        {/* End of Admin Dashboard */}

        {/* =====Officer Dashboard Start here==== */}

        <Route path ="/staff/staff-dashboard" element={<StaffDashboard/>}/>
        <Route path = "/staff/register-land" element = {<LandRegistration />}/>
        <Route path = "/staff/registered-land" element = {<RegisteredLand />}/>
        <Route path = "/staff/land-owner" element = {<LandOwner />}/>

        {/* End of Officer Dashboard */}
        
        {/* =====Owner Dashboard Start here==== */}

        <Route path="/owner/owner-dashboard" element={<OwnerDashboard/>} />
        <Route path="/owner/land-list" element={<LandList/>} />
        

        {/* End of Owner Dashboard */}


      </Routes>
    </Router>
  );
}

export default App;
