import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

const Layout: React.FC = () => {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 ml-[260px]">
        <TopBar />
        <main className="mt-20 p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
