import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { BG_COLOR, PRIMARY_COLOR } from "../constants/constants";

type ErrorScreenProps = {
  retry: () => void;
};

const ErrorScreen = ({ retry }: ErrorScreenProps) => {
  return (
    <View style={styles.container}>
      <Ionicons name="cloud-offline-outline" size={65} />
      <Text style={styles.title}>Oh No!</Text>
      <Text style={styles.description}>Slow or no internet connection</Text>
      <Text style={styles.description}>
        Please check your connection and try again
      </Text>
      <Pressable style={styles.btn} onPress={retry}>
        <Text style={styles.description}>Try Again.</Text>
      </Pressable>
    </View>
  );
};
export default ErrorScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: PRIMARY_COLOR,
  },
  description: {
    fontSize: 16,
    fontWeight: "400",
    color: PRIMARY_COLOR,
  },
  btn: {
    marginTop: 15,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
});
