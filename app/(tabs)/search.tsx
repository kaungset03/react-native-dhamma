import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AntDesign } from "@expo/vector-icons";
import { BG_COLOR, PRIMARY_COLOR } from "../../constants/constants";
import { Link } from "expo-router";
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
        <Text style={styles.title}>Search</Text>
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
  title: {
    fontSize: 26,
    fontWeight: "bold",
    paddingHorizontal: 10,
    paddingTop: 25,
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
    height: 70,
  },
});
