import { useQuery } from "@tanstack/react-query";

import { getTracksByAlbum } from "../utils/firebase/firebaseStore";

const useGetTracksByAlbum = (albumId: string) => {
  const query = useQuery({
    queryKey: [`tracks-${albumId}`],
    queryFn: () => getTracksByAlbum(albumId),
  });
  return query;
};
export default useGetTracksByAlbum;
