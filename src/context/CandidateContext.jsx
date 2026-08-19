import React, { createContext, useContext } from "react";
import { usePlatform } from "./PlatformContext";

const CandidateContext = createContext(null);

export function CandidateProvider({ children }) {
  return <>{children}</>;
}

export function useCandidate() {
  const platform = usePlatform();
  return {
    candidate: platform.currentCandidate,
    register: platform.registerCandidate,
    updateSection: platform.updateCandidateSection,
    addDocument: platform.uploadCandidateDocument,
    setStageStatus: platform.setCandidateStageDirect,
    recordPayment: platform.processConsultationPayment,
    logout: () => platform.setCurrentCandidate(null),
    profileCompletion: platform.calculateProfileCompletion,
  };
}
