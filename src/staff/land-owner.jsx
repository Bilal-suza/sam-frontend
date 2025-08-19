import React, { useState } from 'react';
import { FaSearch, FaEdit, FaSort, FaSortUp, FaSortDown } from 'react-icons/fa';
import Sidebar from './sidebar';
import Header from './header';

const LandOwner = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const [ownerData, setOwnerData] = useState([
    {
      id: 1,
      land_id: 'L001',
      zanID: '0245677810',
      fullName: 'Thamrat Ali Seif',
      ownerType: 'Individual Ownership',
      phone: '+255 774 456 789',
      email: 'thamrat@gmail.com',
      address: 'Mpendae',
    },
    {
      id: 2,
      land_id: 'L002',
      zanID: '0321453265',
      fullName: 'Ramadhan Kassim Ali',
      ownerType: 'Family Ownership',
      phone: '+255 687 654 321',
      email: 'ramadhan@gamail.com',
      address: 'Bububu',
    },
    {
      id: 3,
      land_id: 'L005',
      zanID: '0365418965',
      fullName: 'Maryam Juma Omar',
      ownerType: 'Corporate Ownership',
      phone: '+255 655 523 337',
      email: 'maryam@gmail.com',
      address: 'Donge',
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedData = [...ownerData].sort((a, b) => {
    if (!sortConfig.key) return 0;
    return sortConfig.direction === 'asc'
      ? (a[sortConfig.key] > b[sortConfig.key] ? 1 : -1)
      : (a[sortConfig.key] < b[sortConfig.key] ? 1 : -1);
  });

const filteredData = sortedData.filter((owner) =>
  Object.values(owner).some((value) =>
    String(value).toLowerCase().includes(searchTerm.toLowerCase())
  )
);

  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const currentData = filteredData.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return <FaSort className="ms-1" />;
    return sortConfig.direction === 'asc'
      ? <FaSortUp className="ms-1" />
      : <FaSortDown className="ms-1" />;
  };

  return (
    <div className="wrapper">
      <Sidebar isOpen={isSidebarOpen} />
      <div id="content" className={`content ${!isSidebarOpen ? 'full-width' : ''}`}>
        <Header toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} />

        <div className="container-fluid">
          <div className="mt-3 mb-4">
            <div className="row gy-2 align-items-center">
              <div className="col-12">
                <h4 className="text-gray-800">Registered Land Owners</h4>
              </div>

              <div className="col-md-6 col-lg-2">
                <div className="input-group input-group-sm">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search..."
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <span className="input-group-text">
                    <FaSearch />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="card shadow">
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <thead className="thead-light">
                    <tr>
                      <th onClick={() => requestSort('id')} style={{ cursor: 'pointer' }}>
                        ID {getSortIcon('id')}
                      </th>
                      <th onClick={() => requestSort('land_id')} style={{ cursor: 'pointer' }}>
                        Land ID {getSortIcon('land_id')}
                      </th>
                      <th onClick={() => requestSort('zanID')} style={{ cursor: 'pointer' }}>
                        Zan ID {getSortIcon('zanID')}
                      </th>
                      <th onClick={() => requestSort('fullName')} style={{ cursor: 'pointer' }}>
                        Full Name {getSortIcon('fullName')}
                      </th>
                      <th onClick={() => requestSort('ownerType')} style={{ cursor: 'pointer' }}>
                        Owner Type {getSortIcon('ownerType')}
                      </th>
                      <th>Phone No</th>
                      <th onClick={() => requestSort('email')} style={{ cursor: 'pointer' }}>
                        Email {getSortIcon('email')}
                      </th>
                      <th onClick={() => requestSort('address')} style={{ cursor: 'pointer' }}>
                        Address {getSortIcon('address')}
                      </th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentData.map((owner) => (
                      <tr key={owner.id}>
                        <td>{owner.id}</td>
                        <td>{owner.land_id}</td>
                        <td>{owner.zanID}</td>
                        <td>{owner.fullName}</td>
                        <td>{owner.ownerType}</td>
                        <td>{owner.phone}</td>
                        <td>{owner.email}</td>
                        <td>{owner.address}</td>
                        <td>
                          <button className="btn btn-sm btn-primary me-2">
                            <FaEdit />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="d-flex justify-content-between align-items-center mt-3">
                <div>
                  Showing {((currentPage - 1) * rowsPerPage) + 1} to{' '}
                  {Math.min(currentPage * rowsPerPage, filteredData.length)} of{' '}
                  {filteredData.length} entries
                </div>
                <div className="d-flex align-items-center">
                  <span className="me-2">Rows per page:</span>
                  <select
                    className="form-select form-select-sm"
                    style={{ width: '70px' }}
                  >
                    <option>5</option>
                    <option>10</option>
                    <option>25</option>
                  </select>

                  <div className="btn-group ms-3">
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage(prev => prev - 1)}
                    >
                      Previous
                    </button>
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage(prev => prev + 1)}
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandOwner;
