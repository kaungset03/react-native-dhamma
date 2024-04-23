import { StyleSheet, Text, View } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  SharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";
import { BG_COLOR } from "../constants/constants";

const HEIGHT = 250;

const TestHeader = ({ scrollY }: { scrollY: SharedValue<number> }) => {
  const animatedStyle = useAnimatedStyle(() => {
    return {
      height: interpolate(
        scrollY.value,
        [0, 150],
        [HEIGHT, 100],
        Extrapolation.CLAMP
      ),
    };
  });

  const animatedOpacity = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [0, 150], [1, 0], Extrapolation.CLAMP),
  }));

  return (
    <Animated.View style={[styles.header, animatedStyle]}>
      <View style={[styles.title]}>
        <Text>Hello</Text>
        <Text>Hi</Text>
      </View>
      <Animated.View style={animatedOpacity}>
        <View style={styles.img} />
      </Animated.View>
    </Animated.View>
  );
};
export default TestHeader;
const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    justifyContent: "space-between",
    gap: 20,
    position: "absolute",
    left: 0,
    right: 0,
    backgroundColor: BG_COLOR,
  },
  text: {
    fontSize: 26,
    fontWeight: "bold",
  },
  title: {
    width: "100%",
    height: 100,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "white",
  },
  img: {
    width: 150,
    height: 150,
    backgroundColor: "white",
    borderRadius: 150,
  },
});
