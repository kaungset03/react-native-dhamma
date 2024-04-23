import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { AntDesign, Entypo } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link } from "expo-router";
import { BG_COLOR, PRIMARY_COLOR } from "../../constants/constants";
import BlankFooter from "../../components/ui/BlankFooter";
import BackCircleBtn from "../../components/ui/BackCIrcleBtn";

const AudiolistPage = () => {
  const scrollY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler((e) => {
    "use worklet";
    scrollY.value = e.contentOffset.y;
  });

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
    opacity: interpolate(scrollY.value, [150, 200], [0, 1], Extrapolation.CLAMP),
  }));

  const data = [
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
  ];
  const renderItem = ({ item }: { item: number }) => {
    return (
      <Link href={"/player"} asChild>
        <Pressable style={styles.listItem}>
          <View style={styles.info}>
            <AntDesign name="playcircleo" size={30} color={PRIMARY_COLOR} />
            <View>
              <Text style={styles.title}>
                How to do this in react - {item}.
              </Text>
              <Text>John Doe</Text>
            </View>
          </View>
          <Text>37:04</Text>
        </Pressable>
      </Link>
    );
  };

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
        <Entypo name="heart-outlined" size={30} color={PRIMARY_COLOR} />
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
      <Animated.FlatList
        onScroll={scrollHandler}
        style={styles.list}
        data={data}
        renderItem={renderItem}
        ListFooterComponent={() => <BlankFooter number={6} />}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};
export default AudiolistPage;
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
  title: {
    fontWeight: "bold",
    textAlign: "center",
  },
  speaker: {
    fontSize: 16,
  },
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
  info: { flexDirection: "row", alignItems: "center", gap: 10 },
});
