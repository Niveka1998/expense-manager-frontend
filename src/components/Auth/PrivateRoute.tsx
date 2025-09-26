import React from 'react';
import { Navigate } from 'react-router-dom';
import { isAuthenticated, validateToken } from '../../services/auth';

interface PrivateRouteProps {
  children: React.ReactNode;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  const [isValidating, setIsValidating] = React.useState(true);
  const [isValidToken, setIsValidToken] = React.useState(false);

  React.useEffect(() => {
    const checkAuth = async () => {
      if (isAuthenticated()) {
        const isValid = await validateToken();
        setIsValidToken(isValid);
      }
      setIsValidating(false);
    };

    checkAuth();
  }, []);

  if (isValidating) {
    return <div>Loading...</div>;
  }

  return isValidToken ? <>{children}</> : <Navigate to="/login" />;
};

export default PrivateRoute;