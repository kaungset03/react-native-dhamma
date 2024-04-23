import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { PRIMARY_COLOR } from "../../constants/constants";

const FloatingPlayer = () => {
  return (
    <View style={styles.floating}>
      <View style={styles.textContainer}>
        <Text numberOfLines={1} textBreakStrategy="simple" style={styles.title}>
          Lorem ipsum dolor sit Lorem ipsum dolor, sit amet consectetur
          adipisicing elit. Suscipit dolor exercitationem quis dolore dolores
          quaerat aliquam dolorem, facilis dicta deleniti.
        </Text>
        <Text>John Doe</Text>
      </View>
      <Pressable>
        <Ionicons name="play" size={30} color={PRIMARY_COLOR} />
      </Pressable>
    </View>
  );
};
export default FloatingPlayer;
const styles = StyleSheet.create({
  floating: {
    position: "absolute",
    bottom: 52,
    left: 5,
    right: 5,
    height: 60,
    backgroundColor: "white",
    borderRadius: 10,
    elevation: 1,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: PRIMARY_COLOR,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
  },
  textContainer: {
    width: "80%",
  },
  title: {
    fontWeight: "bold",
  },
});
