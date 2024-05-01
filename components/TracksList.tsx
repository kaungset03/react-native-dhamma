import { FlashList, ListRenderItem } from "@shopify/flash-list";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  SharedValue,
  useAnimatedScrollHandler,
} from "react-native-reanimated";

import BlankFooter from "./ui/BlankFooter";
import LineText from "./ui/LineText";
import { THUMBNAIL_URL } from "../constants/constants";
import useAppContext from "../context/AppContext";
import type { Album, Track } from "../types/types";

type TracksListProps = {
  tracks: Track[];
  info: Album;
  scrollY: SharedValue<number>;
};

const HEADER_HEIGHT = 280;

const AnimatedFlashList = Animated.createAnimatedComponent(FlashList);

const TracksList = ({ tracks, info, scrollY }: TracksListProps) => {
  const { setSelectedTrack, setTrackArr } = useAppContext();
  const scrollHandler = useAnimatedScrollHandler((e) => {
    scrollY.value = e.contentOffset.y;
  });

  const handleSelectTrack = (item: Track) => {
    setSelectedTrack(item);
    setTrackArr(tracks);
  };

  const renderItem: ListRenderItem<any> = ({ item, index }) => {
    return (
      <Pressable
        style={[styles.rowFlex, styles.listItem]}
        onPress={() => handleSelectTrack(item)}
        android_ripple={{ color: "white" }}
      >
        <View style={styles.rowFlex}>
          <Text style={styles.listNo}>{index + 1}</Text>
          <View style={styles.infoContainer}>
            <LineText numOfLine={1} style={styles.name}>
              {item.name.trim()}
            </LineText>
            <LineText numOfLine={1}>{item.speaker.name.trim()}</LineText>
          </View>
        </View>
        <Text>{item.duration}</Text>
      </Pressable>
    );
  };

  const listHeader = () => {
    return (
      <View style={styles.header}>
        <View style={styles.imgContainer}>
          <Image
            style={styles.img}
            source={{
              uri: `${THUMBNAIL_URL}/${tracks[0].album.id}`,
            }}
            alt={tracks[0].album.name}
          />
        </View>
        <Text style={[styles.listNo, styles.name]}>{info.name}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <AnimatedFlashList
        data={tracks}
        onScroll={scrollHandler}
        renderItem={renderItem}
        ListHeaderComponent={listHeader}
        ListFooterComponent={BlankFooter}
        estimatedItemSize={77}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};
export default TracksList;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flex: 1,
  },
  rowFlex: {
    flexDirection: "row",
    alignItems: "center",
  },
  header: {
    width: "100%",
    height: HEADER_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  imgContainer: {
    width: 150,
    height: 150,
    borderRadius: 150,
  },
  img: {
    width: "100%",
    height: "100%",
    borderRadius: 150,
    objectFit: "cover",
  },
  listItem: {
    width: "100%",
    paddingVertical: 10,
    paddingRight: 10,
    justifyContent: "space-between",
  },
  listNo: {
    width: 35,
    padding: 10,
    fontWeight: "500",
    fontSize: 16,
    textAlign: "center",
  },
  infoContainer: {
    width: "80%",
  },
  name: {
    fontSize: 16,
    fontWeight: "500",
    width: "100%",
  },
});
