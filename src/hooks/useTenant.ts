import { useState, useEffect } from 'react';

export const useTenant = () => {
  const [tenantId, setTenantId] = useState<string | null>(localStorage.getItem('tenant_id'));

  const updateTenant = (newId: string) => {
    localStorage.setItem('tenant_id', newId);
    setTenantId(newId);
  };

  useEffect(() => {
    const stored = localStorage.getItem('tenant_id');
    if (stored) setTenantId(stored);
  }, []);

  return { tenantId, updateTenant };
};
