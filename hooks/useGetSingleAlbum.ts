import { useQuery } from "@tanstack/react-query";

import {
  getAlbumInfoById,
  getTracksByAlbum,
} from "../utils/firebase/firebaseStore";

const useGetSingleAlbum = (albumId: string) => {
  const query = useQuery({
    queryKey: [`albumInfo-${albumId}`],
    queryFn: async () => {
      const info = await getAlbumInfoById(albumId);
      const tracks = await getTracksByAlbum(albumId);
      return { info, tracks };
    },
  });
  return query;
};
export default useGetSingleAlbum;
