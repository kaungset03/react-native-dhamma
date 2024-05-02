import { FlashList } from "@shopify/flash-list";
import { Link } from "expo-router";
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  View,
} from "react-native";

import ErrorScreen from "./ErrorScreen";
import BlankFooter from "./ui/BlankFooter";
import LineText from "./ui/LineText";
import { PRIMARY_COLOR, THUMBNAIL_URL } from "../constants/constants";
import useGetAllAlbums from "../hooks/useGetAllAlbums";
import type { Album } from "../types/types";

const AlbumsList = () => {
  const { data, isLoading, error, refetch } = useGetAllAlbums();

  const retry = () => {
    refetch();
  };

  const renderItem = ({ item }: { item: Album }) => {
    return (
      <View style={styles.listItem}>
        <Link href={`/albums/${item.id}`} asChild>
          <Pressable style={styles.innerItem}>
            <View style={styles.imgContainer}>
              <Image
                style={styles.img}
                source={{
                  uri: `${THUMBNAIL_URL}/${item.id}`,
                }}
                alt={item.speaker.name}
              />
            </View>
            <LineText numOfLine={1} style={styles.listText}>
              {item.name}
            </LineText>
          </Pressable>
        </Link>
      </View>
    );
  };

  if (isLoading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size={30} color={PRIMARY_COLOR} />
      </View>
    );
  }

  if (error) {
    return <ErrorScreen retry={retry} />;
  }

  if (data) {
    return (
      <View style={styles.container}>
        <FlashList
          data={data}
          estimatedItemSize={200}
          renderItem={renderItem}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={BlankFooter}
        />
      </View>
    );
  }
};
export default AlbumsList;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listItem: {
    width: "100%",
    aspectRatio: 1 / 1,
    padding: 10,
  },
  innerItem: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    gap: 2,
  },
  imgContainer: {
    width: "85%",
    height: "85%",
    borderRadius: 200,
  },
  img: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: 200,
  },
  listText: {
    color: PRIMARY_COLOR,
    fontSize: 16,
    fontWeight: "500",
  },
  loader: {
    marginTop: 25,
  },
});
