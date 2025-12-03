import React, { createContext, useContext, useState } from "react";

const GlobalState = createContext<{
  showSegment: boolean;
  setShowSegment: (val: boolean) => void;
  hideEmailPdf: boolean;
  setHideEmailPdf: (val: boolean) => void;
}>({
  showSegment: true,
  setShowSegment: () => {},
  hideEmailPdf: true,
  setHideEmailPdf: () => {},
});

export const SegmentProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [showSegment, setShowSegment] = useState(true);
  const [hideEmailPdf, setHideEmailPdf] = useState(true);

  return (
    <GlobalState.Provider
      value={{ showSegment, setShowSegment, hideEmailPdf, setHideEmailPdf }}
    >
      {children}
    </GlobalState.Provider>
  );
};

export const useSegment = () => useContext(GlobalState);
