import { StyleSheet, Text, View } from "react-native";
import { BG_COLOR } from "../constants/constants";

const PlaylistScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Coming Soon xD</Text>
    </View>
  );
};
export default PlaylistScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: BG_COLOR,
  },
});
