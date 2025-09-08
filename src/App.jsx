import React, { useState, useEffect } from 'react';
import UserProfile from './UserProfile.jsx'
import AuthPage from './AuthPage.jsx'
const App = () => {
  const [isLogged, setIsLogged] = useState(false);

  useEffect(() => {
    let userInfo = localStorage.getItem("userInfo");
    if (userInfo) {
      setIsLogged(true);
    }
  }, [])

  return isLogged ? <UserProfile /> : <AuthPage setIsLogged={setIsLogged}/>;
};
export default App;
