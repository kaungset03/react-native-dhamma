import { SafeAreaView } from "react-native-safe-area-context";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";
import { Entypo } from "@expo/vector-icons";
import {
  BG_COLOR,
  PRIMARY_COLOR,
  SECONDARY_COLOR,
} from "../constants/constants";

const PlayerScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Link href={".."} asChild>
          <Pressable style={styles.btn}>
            <Entypo name="chevron-left" size={25} />
          </Pressable>
        </Link>
      </View>
      <View style={styles.infoContainer}>
        <View style={styles.img} />
        <View style={styles.speakerContainer}>
          <Text style={styles.title}>How to do this in react - 0</Text>
          <Text>John Doe</Text>
        </View>
      </View>
      <View style={styles.controlContainer}>
        <View style={[styles.rowFlex, styles.timelineContainer]}>
          <Text>03:45</Text>
          <Text>37:04</Text>
        </View>
        <View style={styles.slider} />
        <View style={[styles.rowFlex, styles.btnContainer]}>
          <Pressable style={styles.btn}>
            <Entypo
              name="controller-jump-to-start"
              size={25}
              color={PRIMARY_COLOR}
            />
          </Pressable>
          <Pressable style={styles.btn}>
            <Entypo name="controller-play" size={25} color={PRIMARY_COLOR} />
          </Pressable>
          <Pressable style={styles.btn}>
            <Entypo name="controller-next" size={25} color={PRIMARY_COLOR} />
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};
export default PlayerScreen;
const styles = StyleSheet.create({
  rowFlex: {
    flexDirection: "row",
    alignItems: "center",
  },
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
    padding: 12,
    justifyContent: "space-between"
  },
  btn: {
    borderWidth: 1,
    borderColor: PRIMARY_COLOR,
    alignSelf: "flex-start",
    padding: 8,
    borderRadius: 25,
  },
  img: {
    width: "75%",
    maxWidth: 300,
    aspectRatio: 1 / 1,
    backgroundColor: SECONDARY_COLOR,
    borderRadius: 10,
  },
  infoContainer: {
    justifyContent: "center",
    alignItems: "center",
    gap: 15,
  },
  speakerContainer: {
    alignItems: "center",
    gap: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
  slider: {
    width: "100%",
    height: 3,
    backgroundColor: SECONDARY_COLOR,
  },
  controlContainer: {
    gap: 12,
  },
  timelineContainer: {
    justifyContent: "space-between",
  },
  btnContainer: {
    marginVertical: 15,
    justifyContent: "space-around",
  },
});
