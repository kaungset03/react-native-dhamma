import { StyleSheet, Text, View } from "react-native";

import { BG_COLOR } from "../constants/constants";
const playlist = () => {
  return (
    <View style={styles.container}>
      <Text>Playlist</Text>
      <Text>coming soon xD</Text>
    </View>
  );
};
export default playlist;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
    justifyContent: "center",
    alignItems: "center",
  },
});
