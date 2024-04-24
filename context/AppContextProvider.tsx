import { useState } from "react";
import { AppContext, InitialState, SelectedTrack } from "./AppContext";

type AppContextProviderProps = {
  children: React.ReactNode;
};

const AppContextProvider = ({ children }: AppContextProviderProps) => {
  const [initialTrack, setInitialTrack] = useState<SelectedTrack>();

  const handleSelectedTrack = (s: SelectedTrack) => {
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
