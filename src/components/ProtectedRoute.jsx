import { Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import API from '../api/api';

function ProtectedRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    API.get('/user/check-auth')
      .then(res => {
        setAuthorized(res.data.status);
        setLoading(false);
      })
      .catch(() => {
        setAuthorized(false);
        setLoading(false);
      });
  }, []);

  if (loading) return null;

  return authorized ? children : <Navigate to="/" />;
}

export default ProtectedRoute;
