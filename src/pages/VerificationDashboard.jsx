import React from 'react';
import { Navigate } from 'react-router-dom';

/**
 * Consolidated Entry Point:
 * The verification studio and dashboard are unified directly on the landing page (/).
 * Any requests or stale routes to /verify cleanly redirect to /
 */
export const VerificationDashboard = () => {
  return <Navigate to="/" replace />;
};

export default VerificationDashboard;
