import { Link } from "expo-router";
import { AntDesign } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BG_COLOR, PRIMARY_COLOR } from "../../constants/constants";
import AlbumsList from "../../components/AlbumsList";

const index = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Home</Text>
        <Link href={"/search"}>
          <AntDesign name="search1" size={25} color={PRIMARY_COLOR} />
        </Link>
      </View>
      <AlbumsList />
    </SafeAreaView>
  );
};
export default index;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    height: 50,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
});
