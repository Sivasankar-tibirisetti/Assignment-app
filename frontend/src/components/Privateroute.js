import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
  const { user } = useContext(AuthContext);

  // If user is logged in, render children (protected page)
  // Else redirect to login
  return user ? children : <Navigate to="/login" />;
};

export default PrivateRoute;
