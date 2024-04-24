import { FlatList, StyleSheet, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Entypo } from "@expo/vector-icons";
import { Link } from "expo-router";
import { BG_COLOR, PRIMARY_COLOR, SECONDARY_COLOR } from "../../constants/constants";

const Search = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Link href={".."}>
            <Entypo name="chevron-left" size={25} color={BG_COLOR} />
        </Link>
        <TextInput
          style={styles.input}
          cursorColor={SECONDARY_COLOR}
          placeholderTextColor={BG_COLOR}
          autoFocus
          placeholder="Search query"
        />
      </View>
    </SafeAreaView>
  );
};
export default Search;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  header: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: PRIMARY_COLOR,
    padding: 15,
    gap: 15,
  },
  input: {
    color: BG_COLOR,
    fontSize: 16,
  },
});
