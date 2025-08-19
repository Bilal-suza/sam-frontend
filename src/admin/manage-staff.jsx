import React, { useState } from 'react';
import { FaSearch, FaPlus, FaEdit, FaTrash, FaSort, FaSortUp, FaSortDown } from 'react-icons/fa';
import Sidebar from './sidebar';
import Header from './header';

const ManageStaff = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const [staffData, setStaffData] = useState([
    { id: 1, fullName: 'Thamrat Ali Seif', position: 'Registration Officer', phone: '+255 774 456 789', email: 'thamratseif@gmail.com', status: 'Active' },
    { id: 2, fullName: 'Ramadhan Kassim Ali', position: 'Verification Officer', phone: '+255 687 654 321', email: 'ramadhan@gmail.com', status: 'Inactive' },
    { id: 3, fullName: 'Maryam Juma Omar', position: 'Surveyer', phone: '+255 655 523 337', email: 'maryamomar@gmail.com', status: 'Active' },
    { id: 4, fullName: 'Subira Ali Khamis', position: 'Registration Officer', phone: '+255 623 575 664', email: 'subiraali@gmail.com', status: 'Active' },
    { id: 5, fullName: 'Abdul-Aziz Mohd Ali', position: 'Surveyer', phone: '+255 772 626 355', email: 'aziziali@gmail.com', status: 'Active' },
    { id: 6, fullName: 'Bilal Khamis Haji', position: 'Supervisor Officer', phone: '+255 777 888 999', email: 'bilalhaji@gmail.com', status: 'Active' },
    { id: 7, fullName: 'Ibrahim Asaa Ibrahim', position: 'Registration Officer', phone: '+255 779 488 920', email: 'asaaibrahim@gamil.com', status: 'Pending' },
    { id: 8, fullName: 'Abdallah Saleh Omar', position: 'Registration  Officer', phone: '+255 775 888 936', email: 'omarabdallah@gmaile.com', status: 'Active' },
    { id: 9, fullName: 'Kassim Ibrahim Yussuf', position: 'Registration  Officer', phone: '+255 778 785 876', email: 'kassimibra@gmail.com', status: 'Pending' },
    { id: 10, fullName: 'Ali Mosi Makelele', position: 'Field Officer', phone: '+255 779 858 622', email: 'alimosi@gmail.com', status: 'Inactive' }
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

  const sortedData = [...staffData].sort((a, b) => {
    if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
    if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const filteredData = sortedData.filter(staff =>
    staff.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    staff.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const currentData = filteredData.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return <FaSort className="ms-1" />;
    return sortConfig.direction === 'asc' ? <FaSortUp className="ms-1" /> : <FaSortDown className="ms-1" />;
  };

  return (
    <div className="wrapper">
      <Sidebar isOpen={isSidebarOpen} />
      <div id="content" className={`content ${!isSidebarOpen ? 'full-width' : ''}`}>
        <Header toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} />

        <div className="container-fluid">
          {/* Heading, Search, Add button */}
                    <div className="mt-3 mb-4">
            <div className="row gy-2 align-items-center">
                <div className="col-12">
                <h4 className="text-gray-800">Manage Staff</h4>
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

                <div className="col-md-6 col-lg-4 ms-auto text-end">
                <button className="btn btn-sm btn-primary">
                    <FaPlus className="me-2" /> Add Staff
                </button>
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
                      <th onClick={() => requestSort('fullName')} style={{ cursor: 'pointer' }}>
                        Full Name {getSortIcon('fullName')}
                      </th>
                      <th onClick={() => requestSort('position')} style={{ cursor: 'pointer' }}>
                        Position {getSortIcon('position')}
                      </th>
                      <th>Phone No</th>
                      <th onClick={() => requestSort('email')} style={{ cursor: 'pointer' }}>
                        Email {getSortIcon('email')}
                      </th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentData.map((staff) => (
                      <tr key={staff.id}>
                        <td>{staff.id}</td>
                        <td>{staff.fullName}</td>
                        <td>{staff.position}</td>
                        <td>{staff.phone}</td>
                        <td>{staff.email}</td>
                        <td>
                          <span className={`badge bg-${
                            staff.status === 'Active' ? 'success' :
                            staff.status === 'Inactive' ? 'danger' : 'warning'
                          }`}>
                            {staff.status}
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary me-2">
                            <FaEdit />
                          </button>
                          <button className="btn btn-sm btn-danger">
                            <FaTrash />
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

export default ManageStaff;
