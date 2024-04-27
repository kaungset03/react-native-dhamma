import { useQuery } from "@tanstack/react-query";

import { getAlbumInfoById } from "../utils/firebase/firebaseStore";

const useGetAlbumInfo = (albumId: string) => {
  const query = useQuery({
    queryKey: [`albumInfo-${albumId}`],
    queryFn: () => getAlbumInfoById(albumId),
  });
  return query;
};
export default useGetAlbumInfo;
