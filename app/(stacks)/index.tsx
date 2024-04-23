import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AntDesign } from "@expo/vector-icons";
import { Link } from "expo-router";
import { BG_COLOR, PRIMARY_COLOR } from "../../constants/constants";

const SearchPage = () => {
  const data = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

  const renderItem = ({ item }: { item: number }) => {
    return (
      <Link href={"/audiolist"} style={styles.listItem}>
        <Text>{item}</Text>
      </Link>
    );
  };

  const footer = () => {
    return (
      <>
        <View style={styles.footer} />
        <View style={styles.footer} />
      </>
    );
  };

  return (
    <SafeAreaView style={styles.main}>
      <View style={styles.container}>
        <View style={styles.rowFlex}>
          <Text style={styles.title}>Search</Text>
          <Link href={"/information"}>
            <AntDesign name="infocirlce" size={25} />
          </Link>
        </View>
        <View style={styles.box}>
          <AntDesign name="search1" size={25} color={"black"} />
          <Text style={styles.text}>Search</Text>
        </View>
        <FlatList
          data={data}
          renderItem={renderItem}
          ListFooterComponent={footer}
          showsVerticalScrollIndicator={false}
          columnWrapperStyle={{ gap: 5 }}
          contentContainerStyle={{ gap: 5, padding: 10 }}
          numColumns={2}
          keyExtractor={(item) => `${item}`}
        />
      </View>
    </SafeAreaView>
  );
};
export default SearchPage;
const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  container: {
    gap: 15,
  },
  rowFlex: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: PRIMARY_COLOR,
  },
  box: {
    marginHorizontal: 10,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: PRIMARY_COLOR,
    gap: 10,
    padding: 10,
    borderRadius: 12,
  },
  text: {
    fontSize: 18,
    color: PRIMARY_COLOR,
  },
  listItem: {
    width: "50%",
    aspectRatio: 2 / 1,
    backgroundColor: PRIMARY_COLOR,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  footer: {
    width: "50%",
    height: 65,
  },
});
