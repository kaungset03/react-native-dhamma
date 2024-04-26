import { useState } from "react";
import { AppContext, InitialState } from "./AppContext";
import type { Track } from "../types/types";

type AppContextProviderProps = {
  children: React.ReactNode;
};

const AppContextProvider = ({ children }: AppContextProviderProps) => {
  const [initialTrack, setInitialTrack] = useState<Track>();

  const handleSelectedTrack = (s: Track) => {
    setInitialTrack(s);
  };

  const contextValue: InitialState = {
    selectedTrack: initialTrack,
    setSelectedTrack: handleSelectedTrack,
  };

  return (
    <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>
  );
};
export default AppContextProvider;
