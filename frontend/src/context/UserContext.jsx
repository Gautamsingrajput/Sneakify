import { createContext, useEffect, useState } from 'react';

export const UserContext = createContext();

const UserProvider = ({ children }) => {
  const [isLogged, setIsLogged] = useState(false);
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0); // ✅ NEW: Cart item count

  useEffect(() => {
    const token = localStorage.getItem('token');

    let storedUser = null;
    try {
      const raw = localStorage.getItem('user');
      storedUser = raw ? JSON.parse(raw) : null;
    } catch (err) {
      console.error('Failed to parse user from localStorage:', err);
      localStorage.removeItem('user');
    }

    if (token && storedUser) {
      setUser(storedUser);
      setIsLogged(true);
    }
  }, []);

  const login = (token, user) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
    setIsLogged(true);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setIsLogged(false);
    setCartCount(0); // ✅ Reset cart count
  };

  return (
    <UserContext.Provider
      value={{ isLogged, user, login, logout,setUser, cartCount, setCartCount }}
    >
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
