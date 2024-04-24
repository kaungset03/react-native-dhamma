import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BG_COLOR, PRIMARY_COLOR } from "../../../constants/constants";
import BackCircleBtn from "../../../components/ui/BackCIrcleBtn";
import TracksList from "../../../components/TracksList";
import { useLocalSearchParams } from "expo-router";

const Album = () => {
  const { id } = useLocalSearchParams();
  const scrollY = useSharedValue(0);

  const animatedStyles = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [0, 180], [1, 0], Extrapolation.CLAMP),
    transform: [
      {
        translateY: interpolate(
          scrollY.value,
          [0, 200],
          [0, -200],
          Extrapolation.CLAMP
        ),
      },
    ],
  }));

  const animatedOpacity = useAnimatedStyle(() => ({
    opacity: interpolate(
      scrollY.value,
      [150, 200],
      [0, 1],
      Extrapolation.CLAMP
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
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod,
          inventore?
        </Animated.Text>
        <View />
      </View>
      <Animated.View style={[styles.infoContainer, animatedStyles]}>
        <View style={styles.img} />
        <View style={styles.speakerContainer}>
          <Text style={[styles.title, styles.speaker]}>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit.
          </Text>
          <Text style={styles.speaker}>Lorem, ipsum.</Text>
        </View>
      </Animated.View>
      <TracksList id={id as string} scrollY={scrollY}/>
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
    position: "absolute",
    left: 0,
    right: 0,
    top: 90,
    gap: 8,
  },
  speakerContainer: {
    gap: 3,
    alignItems: "center",
  },
  img: {
    width: 120,
    height: 120,
    backgroundColor: "white",
    borderRadius: 120,
  },
  speaker: {
    fontSize: 16,
    paddingHorizontal: 5,
  },
  title: {
    fontWeight: "bold",
    textAlign: "center",
    color: PRIMARY_COLOR,
  },
});
