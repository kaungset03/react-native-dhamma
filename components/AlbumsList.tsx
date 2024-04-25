import { Link } from "expo-router";
import { FlashList } from "@shopify/flash-list";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { BG_COLOR, PRIMARY_COLOR } from "../constants/constants";
import { Album } from "../types/types";
import BlankFooter from "./ui/BlankFooter";
import useGetAllAlbums from "../hooks/useGetAllAlbums";

const AlbumsList = () => {
  const { data, isLoading } = useGetAllAlbums();
  const renderItem = ({ item }: { item: Album }) => {
    return (
      <View style={styles.listItem}>
        <Link href={`/albums/${item.id}`} asChild>
          <Pressable style={styles.innerItem}>
            <Text style={styles.listText}>{item.name}</Text>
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

  if (data) {
    return (
      <FlashList
        data={data}
        estimatedItemSize={200}
        renderItem={renderItem}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={BlankFooter}
      />
    );
  }
};
export default AlbumsList;
const styles = StyleSheet.create({
  listItem: {
    width: "100%",
    aspectRatio: 1 / 1,
    padding: 3,
  },
  innerItem: {
    width: "100%",
    height: "100%",
    backgroundColor: PRIMARY_COLOR,
    padding: 10,
    justifyContent: "flex-end",
    alignItems: "flex-start",
    borderRadius: 5,
  },
  listText: {
    color: BG_COLOR,
    fontSize: 16,
    fontWeight: "500",
  },
  loader: {
    marginTop: 25,
  },
});
