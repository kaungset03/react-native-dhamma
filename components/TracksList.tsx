import Animated, {
  SharedValue,
  useAnimatedScrollHandler,
} from "react-native-reanimated";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { PRIMARY_COLOR } from "../constants/constants";
import { type Track } from "../types/types";
import BlankFooter from "./ui/BlankFooter";
import useGetTracksByAlbum from "../hooks/useGetTracksByAlbum";
import useAppContext from "../context/AppContext";

type TracksListProps = {
  scrollY: SharedValue<number>;
  id: string;
};

const TracksList = ({ scrollY, id }: TracksListProps) => {
  const { data } = useGetTracksByAlbum(id);
  const { setSelectedTrack } = useAppContext();

  const scrollHandler = useAnimatedScrollHandler((e) => {
    "use worklet";
    scrollY.value = e.contentOffset.y;
  });

  const selectTrackPlay = (id: string, name: string, url: string) => {
    setSelectedTrack({ id, name, url });
  };

  const renderItem = ({ item, index }: { item: Track; index: number }) => {
    const { id, name, url, duration, speaker_name } = item;
    return (
      <Pressable
        style={styles.listItem}
        onPress={() => selectTrackPlay(id, name, url)}
      >
        <View style={styles.info}>
          <Text style={[styles.title, styles.track]}>{index + 1}</Text>
          <View style={styles.textContainer}>
            <Text
              style={styles.title}
              numberOfLines={1}
              textBreakStrategy="simple"
              lineBreakMode="tail"
            >
              {item.name.trim()}
            </Text>
            <Text
              numberOfLines={1}
              textBreakStrategy="simple"
              lineBreakMode="tail"
            >
              {speaker_name}
            </Text>
          </View>
        </View>
        <Text>{duration}</Text>
      </Pressable>
    );
  };
  return (
    <Animated.FlatList
      onScroll={scrollHandler}
      style={styles.list}
      data={data}
      renderItem={renderItem}
      ListFooterComponent={() => <BlankFooter number={5} />}
      showsVerticalScrollIndicator={false}
    />
  );
};
export default TracksList;
const styles = StyleSheet.create({
  list: {
    paddingTop: 200,
  },
  listItem: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
  },
  info: { flexDirection: "row", alignItems: "center", gap: 5 },
  track: {
    width: 30,
    textAlign: "center",
    fontSize: 18,
  },
  title: {
    fontWeight: "bold",
    color: PRIMARY_COLOR,
    fontSize: 16,
  },
  textContainer: {
    width: "80%",
  },
});
