import { createContext, useContext } from "react";

import { Track } from "../types/types";

export type InitialState = {
  selectedTrack: Track | undefined;
  setSelectedTrack: (s: Track) => void;
  trackArr: Track[] | [];
  setTrackArr: (arr: Track[]) => void;
};

const initialState: InitialState = {
  selectedTrack: undefined,
  setSelectedTrack: (s) => console.log(s),
  trackArr: [],
  setTrackArr: (_) => console.log("hello"),
};

export const AppContext = createContext(initialState);

const useAppContext = () => {
  return useContext(AppContext);
};

export default useAppContext;
