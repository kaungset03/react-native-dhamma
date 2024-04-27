//*speakers
export type Speaker = {
  id: string;
  name: string;
};

//*categories or genres or albums
export type Album = {
  id: string;
  name: string;
  speaker_name: string;
  speaker_id: string;
  created_at: {
    nanoseconds: string;
    seconds: string;
  };
};

//*tracks
export type Track = {
  id: string;
  name: string;
  url: string;
  duration: string;
  album_id: string;
  album_name: string;
  speaker_id: string;
  speaker_name: string;
  created_at: string;
};
