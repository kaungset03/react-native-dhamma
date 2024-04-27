import { FlashList, ListRenderItem } from "@shopify/flash-list";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, {
  SharedValue,
  useAnimatedScrollHandler,
} from "react-native-reanimated";

import BlankFooter from "./ui/BlankFooter";
import LineText from "./ui/LineText";
import { PRIMARY_COLOR } from "../constants/constants";
import useAppContext from "../context/AppContext";
import useGetTracksByAlbum from "../hooks/useGetTracksByAlbum";
import type { Track } from "../types/types";

type TracksListProps = {
  scrollY: SharedValue<number>;
  id: string;
};

const AnimatedFlashList = Animated.createAnimatedComponent(FlashList);

const TracksList = ({ scrollY, id }: TracksListProps) => {
  const { setSelectedTrack, setTrackArr } = useAppContext();
  const { data, isLoading } = useGetTracksByAlbum(id);

  const scrollHandler = useAnimatedScrollHandler((e) => {
    "use worklet";
    scrollY.value = e.contentOffset.y;
  });

  const handleTrackToPlay = (item: Track) => {
    if (data) {
      setSelectedTrack(item);
      setTrackArr(data);
    }
  };

  const renderItem: ListRenderItem<any> = ({ item, index }) => {
    const { name, duration, speaker_name } = item;
    return (
      <View style={styles.listItem}>
        <Pressable
          style={styles.innerListItem}
          onPress={() => handleTrackToPlay(item)}
        >
          <View style={styles.info}>
            <Text style={[styles.title, styles.track]}>{index + 1}</Text>
            <View style={styles.textContainer}>
              <LineText style={styles.title} numOfLine={1}>
                {name.trim()}
              </LineText>
              <LineText numOfLine={1}>{speaker_name.trim()}</LineText>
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
