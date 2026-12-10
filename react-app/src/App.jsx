import { useState } from 'react'

import './App.css'

import { useState } from "react";


import EnrollmentForm from './components/EnrollmentForm.jsx';
import LoginForm from './components/LoginForm.jsx';


function App() {
  const [user, setUser] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <div>
      <h1>Learning Platform</h1>

      {!user ? (
        <LoginForm onLogin={setUser} />
      ) : (
        <div>
          <h3>Welcome, {user.name}</h3>

          <button onClick={handleLogout}>
            Logout
          </button>

          <EnrollmentForm />
        </div>
      )}
    </div>
  );
}

export default App;