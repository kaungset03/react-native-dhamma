import { useLocalSearchParams } from "expo-router";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import TracksList from "../../../components/TracksList";
import BackCircleBtn from "../../../components/ui/BackCIrcleBtn";
import { BG_COLOR, PRIMARY_COLOR } from "../../../constants/constants";
import useGetAlbumInfo from "../../../hooks/useGetAlbumInfo";

const HEADER_HEIGHT = 250;

const Album = () => {
  const { id } = useLocalSearchParams();
  const { data, isLoading } = useGetAlbumInfo(id as string);
  const scrollY = useSharedValue(0);

  const animatedStyles = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [0, 200], [1, 0], Extrapolation.CLAMP),
    height: interpolate(
      scrollY.value,
      [0, HEADER_HEIGHT],
      [HEADER_HEIGHT, 0],
      Extrapolation.CLAMP,
    ),
  }));

  const animatedOpacity = useAnimatedStyle(() => ({
    opacity: interpolate(
      scrollY.value,
      [0, HEADER_HEIGHT],
      [0, 1],
      Extrapolation.CLAMP,
    ),
  }));

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.rowFlex}>
        <BackCircleBtn />
        <Animated.Text
          numberOfLines={1}
          textBreakStrategy="simple"
          style={[styles.headerText, animatedOpacity]}
        >
          {data?.name}
        </Animated.Text>
        <View />
      </View>
      <Animated.View style={[styles.infoContainer, animatedStyles]}>
        {isLoading ? (
          <ActivityIndicator color={PRIMARY_COLOR} size={30} />
        ) : (
          <>
            <View style={styles.img} />
            <Text style={styles.speaker}>{data?.name}</Text>
          </>
        )}
      </Animated.View>
      <TracksList id={id as string} scrollY={scrollY} />
    </SafeAreaView>
  );
};
export default Album;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  rowFlex: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 10,
    backgroundColor: BG_COLOR,
  },
  headerText: { width: "70%", fontWeight: "bold", fontSize: 16 },
  infoContainer: {
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  img: {
    width: 120,
    height: 120,
    backgroundColor: "white",
    borderRadius: 120,
  },
  speaker: {
    fontSize: 16,
    paddingHorizontal: 10,
    textAlign: "center",
    color: PRIMARY_COLOR,
  },
});
