// Admin authentication guard — wraps admin routes with login gate
import { useState, useEffect } from 'react';
import AdminLogin from '@/pages/AdminLogin';

interface AdminGuardProps {
  children: React.ReactNode;
}

export default function AdminGuard({ children }: AdminGuardProps) {
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const auth = sessionStorage.getItem('uaepf_admin_auth');
    if (auth === 'true') {
      setAuthenticated(true);
    }
  }, []);

  if (!authenticated) {
    return <AdminLogin onAuthenticate={() => setAuthenticated(true)} />;
  }

  return <>{children}</>;
}
