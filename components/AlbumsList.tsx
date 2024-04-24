import Animated, {
  SharedValue,
  useAnimatedScrollHandler,
} from "react-native-reanimated";
import { Link } from "expo-router";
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

type AlbumsListProps = {
  scrollY: SharedValue<number>;
};

const AlbumsList = ({ scrollY }: AlbumsListProps) => {
  const { data: albums, isLoading } = useGetAllAlbums();
  const scrollHandler = useAnimatedScrollHandler((e) => {
    "use worklet";
    scrollY.value = e.contentOffset.y;
  });
  const renderItem = ({ item }: { item: Album }) => {
    return (
      <Link href={`albums/${item.id}`} asChild>
        <Pressable style={styles.listItem}>
          <Text style={styles.title}>{item.name}</Text>
        </Pressable>
      </Link>
    );
  };

  
  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size={30} color={PRIMARY_COLOR} />
      </View>
    );
  }

  if (albums) {
    return (
      <Animated.FlatList
        data={albums}
        onScroll={scrollHandler}
        renderItem={renderItem}
        contentContainerStyle={{ gap: 3 }}
        ListFooterComponent={BlankFooter}
        showsVerticalScrollIndicator={false}
        numColumns={1}
      />
    );
  }
};
export default AlbumsList;
const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 10,
  },
  listItem: {
    width: "100%",
    aspectRatio: 4 / 1,
    backgroundColor: PRIMARY_COLOR,
    borderRadius: 10,
    padding: 10,
    justifyContent: "center",
  },
  title: {
    color: BG_COLOR,
    fontSize: 16,
    fontWeight: "400",
  },
});
