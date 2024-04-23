import { FlatList, StyleSheet, Text, View } from "react-native";
import { AntDesign } from "@expo/vector-icons";
import { Link } from "expo-router";
import { BG_COLOR, PRIMARY_COLOR } from "../../constants/constants";
import BlankFooter from "../../components/ui/BlankFooter";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";

const SearchPage = () => {
  const scrollY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler((e) => {
    "use worklet";
    scrollY.value = e.contentOffset.y;
  });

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

  const data = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];

  const renderItem = ({ item }: { item: number }) => {
    return (
      <Link href={"/audiolist"} style={styles.listItem}>
        <Text>{item}</Text>
      </Link>
    );
  };

  return (
    <View style={styles.main}>
      <Animated.View style={[styles.contents, animatedTY]}>
        <View style={styles.box}>
          <AntDesign name="search1" size={25} color={"black"} />
          <Text style={styles.text}>Search</Text>
        </View>
        <Animated.FlatList
          data={data}
          onScroll={scrollHandler}
          renderItem={renderItem}
          contentContainerStyle={{ gap: 5 }}
          ListFooterComponent={() => <BlankFooter number={2} />}
          showsVerticalScrollIndicator={false}
          numColumns={1}
          keyExtractor={(item) => `${item}`}
        />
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
  listItem: {
    width: "100%",
    aspectRatio: 4 / 1,
    backgroundColor: PRIMARY_COLOR,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
});
