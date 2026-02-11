
import React, { useState } from 'react';
import Login from './components/Login';
import BranchApp from './components/BranchApp';
import SuperAdmin from './components/SuperAdmin';
import { User } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  if (user.role === 'SUPER_ADMIN') {
    return <SuperAdmin currentUser={user} onLogout={handleLogout} />;
  }

  if (user.role === 'BRANCH_MANAGER') {
    if (!user.branchId) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 text-slate-500">
           <div className="text-center">
             <h2 className="text-xl font-bold mb-2">Account Not Assigned</h2>
             <p>This manager account is not assigned to any branch.</p>
             <button onClick={handleLogout} className="mt-4 text-orange-600 underline">Logout</button>
           </div>
        </div>
      );
    }
    // Render the legacy app wrapped for this specific branch
    return <BranchApp branchId={user.branchId} currentUser={user} onLogout={handleLogout} />;
  }

  return <div>Unknown Role</div>;
};

export default App;
