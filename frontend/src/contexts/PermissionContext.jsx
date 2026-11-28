"use client";

import { createContext, useContext } from "react";

const PermissionContext = createContext({ user: null, permissions: {} });

export const PermissionProvider = ({ user, children }) => (
  <PermissionContext.Provider value={{ user, permissions: user?.permissions || {} }}>
    {children}
  </PermissionContext.Provider>
);

export const usePermissions = () => {
  const context = useContext(PermissionContext);
  return {
    ...context,
    canAccess: (permissionKey) =>
      context.user?.role === "admin" || context.permissions[permissionKey] === true,
  };
};
