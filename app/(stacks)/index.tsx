import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { AntDesign } from "@expo/vector-icons";
import { Link } from "expo-router";
import { BG_COLOR, PRIMARY_COLOR } from "../../constants/constants";
import AlbumsList from "../../components/AlbumsList";

const SearchPage = () => {
  const scrollY = useSharedValue(0);

  const animatedStyles = useAnimatedStyle(() => ({
    height: interpolate(scrollY.value, [0, 140], [140, 0], Extrapolation.CLAMP),
    opacity: interpolate(scrollY.value, [0, 80], [1, 0], Extrapolation.CLAMP),
  }));

  const animatedTY = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: interpolate(
          scrollY.value,
          [0, 140],
          [0, -60],
          Extrapolation.CLAMP
        ),
      },
    ],
  }));

  return (
    <View style={styles.main}>
      <Animated.View style={[styles.contents, animatedTY]}>
        <Link href={"/search"} asChild>
          <Pressable style={styles.box}>
            <AntDesign name="search1" size={25} color={"black"} />
            <Text style={styles.text}>Search</Text>
          </Pressable>
        </Link>
        <AlbumsList scrollY={scrollY} />
      </Animated.View>
      <Animated.View style={[styles.rowFlex, animatedStyles]}>
        <Text style={styles.title}>Search</Text>
        <Link href={"/information"}>
          <AntDesign name="infocirlce" size={25} />
        </Link>
      </Animated.View>
    </View>
  );
};
export default SearchPage;
const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  rowFlex: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 10,
  },
  contents: {
    paddingTop: 120,
    paddingHorizontal: 10,
    gap: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: PRIMARY_COLOR,
  },
  box: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: PRIMARY_COLOR,
    gap: 10,
    padding: 10,
    borderRadius: 12,
  },
  text: {
    fontSize: 18,
    color: PRIMARY_COLOR,
  },
});
