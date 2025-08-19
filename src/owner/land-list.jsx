import React, { useState } from 'react';
import { FaMapMarkerAlt } from 'react-icons/fa';
import Sidebar from './sidebar';
import Header from './header';

const LandList = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const landData = [
    {
      landId: 'LND001',
      ownerName: 'Thamrat Ali Seif',
      zanId: '0245677810',
      region: 'Mjini Magharibi',
      district: 'Magharibi B',
      shehia: 'Mpendae',
      area: '2.5',
      ownerType: 'Individual Ownership',
    },
    {
      landId: 'LND002',
      ownerName: 'Maryam Juma Omar',
      zanId: '0365418965',
      region: 'Kusini Unguja',
      district: 'Kati',
      shehia: 'Donge',
      area: '4.0',
      ownerType: 'Corporate Ownership',
    },
  ];

  return (
    <div className="wrapper">
      <Sidebar isOpen={isSidebarOpen} />
      <div id="content" className={`content ${!isSidebarOpen ? 'full-width' : ''}`}>
        <Header toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} />

        <div className="container-fluid mt-4">
          <h4 className="mb-3 text-gray-800">My Land List</h4>
          <div className="card shadow">
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-bordered table-hover">
                  <thead className="thead-light">
                    <tr>
                      <th>Land ID</th>
                      <th>Owner Name</th>
                      <th>Zan ID</th>
                      <th>Region</th>
                      <th>District</th>
                      <th>Shehia</th>
                      <th>Heka</th>
                      <th>Owner Type</th>
                      <th>View Location</th>
                    </tr>
                  </thead>
                  <tbody>
                    {landData.map((land, index) => (
                      <tr key={index}>
                        <td>{land.landId}</td>
                        <td>{land.ownerName}</td>
                        <td>{land.zanId}</td>
                        <td>{land.region}</td>
                        <td>{land.district}</td>
                        <td>{land.shehia}</td>
                        <td>{land.area}</td>
                        <td>{land.ownerType}</td>
                        <td className="text-center">
                          <button className="btn btn-sm btn-outline-info" title="View on Map">
                            <FaMapMarkerAlt />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandList;
