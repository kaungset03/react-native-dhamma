import { AntDesign } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import ErrorScreen from "../../../components/ErrorScreen";
import FullscreenLoading from "../../../components/FullscreenLoading";
import TracksList from "../../../components/TracksList";
import BackCircleBtn from "../../../components/ui/BackCIrcleBtn";
import { BG_COLOR } from "../../../constants/constants";
import useGetSingleAlbum from "../../../hooks/useGetSingleAlbum";

const Album = () => {
  const { id } = useLocalSearchParams();
  const { data, isLoading, error, refetch } = useGetSingleAlbum(id as string);

  const retry = () => {
    refetch();
  };

  const scrollY = useSharedValue(0);

  const animatedStyles = useAnimatedStyle(() => ({
    opacity: interpolate(
      scrollY.value,
      [200, 280],
      [0, 1],
      Extrapolation.CLAMP,
    ),
  }));

  if (isLoading) {
    return <FullscreenLoading />;
  }

  if (error) {
    return <ErrorScreen retry={retry} />;
  }

  if (data) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <BackCircleBtn />
          <Animated.Text
            style={[styles.title, animatedStyles]}
            numberOfLines={1}
            textBreakStrategy="simple"
            lineBreakMode="tail"
          >
            {data.info.name}
          </Animated.Text>
          <Pressable>
            <AntDesign name="hearto" size={25} />
          </Pressable>
          <View />
        </View>
        <TracksList tracks={data.tracks} info={data.info} scrollY={scrollY} />
      </SafeAreaView>
    );
  }
};
export default Album;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
    width: "75%",
  },
});
