import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { menuData } from './verticalMenuData';

interface PageLayoutProps {
  mainMenu: keyof typeof menuData;
  children: React.ReactNode;
}

const PageLayout: React.FC<PageLayoutProps> = ({ mainMenu, children }) => {
  const location = useLocation();
  const subMenuItems = menuData[mainMenu] || [];

  // Find the current subMenu based on the path
  const currentSubMenu = subMenuItems.find(item => item.path === location.pathname)?.title || '';

  return (
    <div>
      {/* Header Image */}
      <div className="page-header-image">
        <h2>{mainMenu}</h2>
      </div>

      {/* Horizontal Sub-navigation */}
      <div className="sub-nav-container">
        <ul className="nav sub-nav">
          {subMenuItems.map((item, index) => (
            <li key={index} className="nav-item">
              <Link 
                to={item.path} 
                className={`nav-link ${item.title === currentSubMenu ? 'active' : ''}`}>
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Page Content */}
      <div className="container mt-4">
        <div className="row">
          <div className="col-md-12">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PageLayout;