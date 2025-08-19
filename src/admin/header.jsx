import React from 'react';

const Header = ({ toggleSidebar }) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container-fluid">
        <button type="button" id="sidebarCollapse" className="btn btn-info" onClick={toggleSidebar}>
          <i className="fas fa-align-left"></i>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" id="notificationsDropdown" role="button" data-bs-toggle="dropdown">
                <i className="fas fa-bell"></i>
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  4
                </span>
              </a>
              <ul className="dropdown-menu dropdown-menu-end shadow" aria-labelledby="notificationsDropdown">
                <li><h6 className="dropdown-header">New Messages (4)</h6></li>
                <li>
                  <a className="dropdown-item" href="#">
                    <div className="d-flex align-items-center">
                      <i className="fas fa-envelope text-primary me-3"></i>
                      <div>
                        <div className="fw-bold">Message 1</div>
                        <small className="text-muted">3 mins ago</small>
                      </div>
                    </div>
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    <div className="d-flex align-items-center">
                      <i className="fas fa-envelope text-primary me-3"></i>
                      <div>
                        <div className="fw-bold">Message 2</div>
                        <small className="text-muted">1 hour ago</small>
                      </div>
                    </div>
                  </a>
                </li>
                <li><hr className="dropdown-divider" /></li>
                <li><a className="dropdown-item text-center text-primary" href="#">View all messages</a></li>
              </ul>
            </li>

            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" id="userDropdown" role="button" data-bs-toggle="dropdown">
                <i className="fas fa-user-circle me-1"></i> Admin User
              </a>
              <ul className="dropdown-menu dropdown-menu-end shadow">
                <li><h6 className="dropdown-header">User Profile</h6></li>
                <li><a className="dropdown-item" href="#"><i className="fas fa-user me-2"></i> Profile</a></li>
                <li><a className="dropdown-item" href="#"><i className="fas fa-chart-line me-2"></i> Analytics</a></li>
                <li><hr className="dropdown-divider" /></li>
                <li><a className="dropdown-item" href="#"><i className="fas fa-cog me-2"></i> Settings & Privacy</a></li>
                <li><a className="dropdown-item" href="#"><i className="fas fa-question-circle me-2"></i> Help Center</a></li>
                <li><hr className="dropdown-divider" /></li>
                <li><a className="dropdown-item text-danger" href="/login"><i className="fas fa-sign-out-alt me-2"></i> Log out</a></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
