import { Entypo } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BG_COLOR } from "../constants/constants";

const SettingPage = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>About App</Text>
      <View style={styles.statsContainer}>
        <Text style={styles.stats}>App Version</Text>
        <Text>1.0.0</Text>
      </View>
      <View style={styles.statsContainer}>
        <Text style={styles.stats}>Terms and Conditions</Text>
        <Entypo name="chevron-small-right" size={23} />
      </View>
      <View style={styles.statsContainer}>
        <Text style={styles.stats}>Privacy Policy</Text>
        <Entypo name="chevron-small-right" size={23} />
      </View>
    </SafeAreaView>
  );
};
export default SettingPage;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
    gap: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    padding: 10,
  },
  statsContainer: {
    backgroundColor: "white",
    height: 55,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  stats: {
    fontSize: 14,
    fontWeight: "400",
  },
});
