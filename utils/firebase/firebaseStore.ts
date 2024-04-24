import {
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { FIRESTORE_DB } from "./firebaseConfig";
import { Album, Track } from "../../types/types";

export const getAllAlbums = async () => {
  const queryRef = query(
    collection(FIRESTORE_DB, "albums"),
    orderBy("created_at", "desc")
  );
  try {
    let data: Album[] = [];
    const querySnapshot = await getDocs(queryRef);
    querySnapshot.forEach((doc) => {
      data.push({
        id: doc.id,
        ...doc.data(),
      } as Album);
    });
    return data;
  } catch (error) {
    throw new Error("error");
  }
};

export const getTracksByAlbum = async (albumId: string) => {
  const queryRef = query(
    collection(FIRESTORE_DB, "tracks"),
    where("album_id", "==", albumId),
  );
  try {
    const querySnapshot = await getDocs(queryRef);
    const data = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    return data as Track[];
  } catch (error) {
    throw new Error("error");
  }
};
