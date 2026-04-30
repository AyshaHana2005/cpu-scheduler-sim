import React, { useState } from 'react';
import { DashboardPage } from './pages/DashboardPage';
import { DocumentationPage } from './pages/DocumentationPage';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  return (
    <div className="antialiased min-h-screen flex flex-col">
      {currentPage === 'dashboard' ? (
        <DashboardPage onNavigateDoc={() => setCurrentPage('docs')} />
      ) : (
        <DocumentationPage onBack={() => setCurrentPage('dashboard')} />
      )}
    </div>
  );
}

export default App;
