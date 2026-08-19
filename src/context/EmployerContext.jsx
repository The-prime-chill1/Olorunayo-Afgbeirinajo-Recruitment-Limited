import React, { createContext, useContext } from "react";
import { usePlatform } from "./PlatformContext";

const EmployerContext = createContext(null);

export function EmployerProvider({ children }) {
  return <>{children}</>;
}

export function useEmployer() {
  const platform = usePlatform();
  return {
    employer: platform.employerUser,
    register: (profile) => platform.employerUser,
    addVacancy: platform.postNewJob,
    removeVacancy: (id) => {},
    logout: () => {},
  };
}
