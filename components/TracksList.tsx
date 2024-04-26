import Animated, {
  SharedValue,
  useAnimatedScrollHandler,
} from "react-native-reanimated";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { FlashList, ListRenderItem } from "@shopify/flash-list";
import { PRIMARY_COLOR } from "../constants/constants";
import BlankFooter from "./ui/BlankFooter";
import useGetTracksByAlbum from "../hooks/useGetTracksByAlbum";
import useAppContext from "../context/AppContext";

type TracksListProps = {
  scrollY: SharedValue<number>;
  id: string;
};

const AnimatedFlashList = Animated.createAnimatedComponent(FlashList);

const TracksList = ({ scrollY, id }: TracksListProps) => {
  const { setSelectedTrack } = useAppContext();
  const { data, isLoading } = useGetTracksByAlbum(id);

  const scrollHandler = useAnimatedScrollHandler((e) => {
    "use worklet";
    scrollY.value = e.contentOffset.y;
  });

  const renderItem: ListRenderItem<any> = ({ item, index }) => {
    const { name, duration, speaker_name } = item;
    return (
      <View style={styles.listItem}>
        <Pressable
          style={styles.innerListItem}
          onPress={() => setSelectedTrack(item)}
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
                {name.trim()}
              </Text>
              <Text
                numberOfLines={1}
                textBreakStrategy="simple"
                lineBreakMode="tail"
              >
                {speaker_name.trim()}
              </Text>
            </View>
          </View>
          <Text>{duration}</Text>
        </Pressable>
      </View>
    );
  };

  if (isLoading) {
    return (
      <View>
        <ActivityIndicator color={PRIMARY_COLOR} size={30} />
      </View>
    );
  }
  if (data) {
    return (
      <AnimatedFlashList
        onScroll={scrollHandler}
        data={data}
        renderItem={renderItem}
        estimatedItemSize={55}
        ListFooterComponent={() => <BlankFooter number={5} />}
        showsVerticalScrollIndicator={false}
      />
    );
  }
};
export default TracksList;
const styles = StyleSheet.create({
  listItem: {
    width: "100%",
    height: 55,
  },
  innerListItem: {
    width: "100%",
    height: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 6,
  },
  info: { flexDirection: "row", alignItems: "center", gap: 5 },
  track: {
    width: 25,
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
