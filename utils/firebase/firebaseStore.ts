import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  where,
} from "firebase/firestore";

import { FIRESTORE_DB } from "./firebaseConfig";
import { Album, Track } from "../../types/types";

//* home page all albums
export const getAllAlbums = async () => {
  const queryRef = query(
    collection(FIRESTORE_DB, "albums"),
    orderBy("created_at", "desc"),
  );
  try {
    const querySnapshot = await getDocs(queryRef);
    const data = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    return data as Album[];
  } catch (error) {
    console.log(error);
    throw new Error("error");
  }
};

//*album name and speaker name
export const getAlbumInfoById = async (albumId: string) => {
  const queryRef = doc(FIRESTORE_DB, "albums", albumId);
  try {
    const docSnap = await getDoc(queryRef);
    if (docSnap.exists()) return { id: docSnap.id, ...docSnap.data() } as Album;
    throw new Error("Data doesn't exist.");
  } catch (error) {
    console.log(error);
    throw new Error("An expected error.");
  }
};

//* tracks within album
export const getTracksByAlbum = async (albumId: string) => {
  const queryRef = query(
    collection(FIRESTORE_DB, "tracks"),
    where("album.id", "==", albumId),
    orderBy("created_at", "desc"),
  );
  try {
    const querySnapshot = await getDocs(queryRef);
    const data = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    return data as Track[];
  } catch (error) {
    console.log(error);
    throw new Error("error");
  }
};
