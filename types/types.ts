import { type Timestamp } from "firebase/firestore";

//*speakers
export type Speaker = {
  id: string;
  name: string;
};

//*categories or genres or albums
export type Album = {
  id: string;
  name: string;
  speaker: {
    id: string;
    name: string;
  };
  created_at: Timestamp;
};

//*tracks
export type Track = {
  id: string;
  name: string;
  url: string;
  duration: string;
  speaker: {
    id: string;
    name: string;
  };
  album: {
    id: string;
    name: string;
  };
  created_at: Timestamp;
};
