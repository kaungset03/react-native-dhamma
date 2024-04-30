import { ActivityIndicator, StyleSheet, View } from "react-native";

import { PRIMARY_COLOR } from "../constants/constants";
const FullscreenLoading = () => {
  return (
    <View style={styles.container}>
      <ActivityIndicator color={PRIMARY_COLOR} size="large" />
    </View>
  );
};
export default FullscreenLoading;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
