import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Navbar from './NavBar';

interface BaseLayoutProps {
  children: React.ReactNode;
  title?: string;
}

const BaseLayout: React.FC<BaseLayoutProps> = ({ children, title }) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const handleSidebarToggle = (collapsed: boolean) => {
    setIsSidebarCollapsed(collapsed);
  };

  return (
    <div className="dashboard-container">
      <Navbar />
      <Sidebar onToggle={handleSidebarToggle} />
      <div className={`main-content ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <div className="content-wrapper">
          {title && <h1>{title}</h1>}
          {children}
        </div>
      </div>
    </div>
  );
};

export default BaseLayout;