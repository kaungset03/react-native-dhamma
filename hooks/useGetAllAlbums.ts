import { useQuery } from "@tanstack/react-query";

import { getAllAlbums } from "../utils/firebase/firebaseStore";

const useGetAllAlbums = () => {
  const query = useQuery({
    queryKey: ["all-albums"],
    queryFn: getAllAlbums,
  });
  return query;
};
export default useGetAllAlbums;
