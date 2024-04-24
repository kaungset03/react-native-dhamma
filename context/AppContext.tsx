import { createContext, useContext } from "react";

export type SelectedTrack =
  | { id: string; name: string; url: string }
  | undefined;

export type InitialState = {
  selectedTrack: SelectedTrack;
  setSelectedTrack: (s: SelectedTrack) => void;
};

const initialState: InitialState = {
  selectedTrack: undefined,
  setSelectedTrack: (s) => console.log(s),
};

export const AppContext = createContext(initialState);

const useAppContext = () => {
  return useContext(AppContext);
};

export default useAppContext;
