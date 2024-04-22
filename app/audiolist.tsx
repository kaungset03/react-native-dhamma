import { Link } from "expo-router";
import { AntDesign, Entypo } from "@expo/vector-icons";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BG_COLOR, PRIMARY_COLOR } from "../constants/constants";
const audiolist = () => {
  const data = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const renderItem = ({ item }: { item: number }) => {
    return (
      <Link href={"/player"} asChild>
        <Pressable style={styles.listItem}>
          <View style={styles.infoContainer}>
            <AntDesign name="playcircleo" size={35} />
            <View style={styles.info}>
              <Text style={styles.title}>
                How to do this in react - {item}.
              </Text>
              <Text>John Doe</Text>
            </View>
          </View>
          <Text>37:04</Text>
        </Pressable>
      </Link>
    );
  };

  const listHeader = () => {
    return (
      <View style={styles.header}>
        <View style={styles.nav}>
          <Link href={".."}>
            <Entypo name="chevron-left" size={25} />
          </Link>
          <Entypo name="heart-outlined" size={25} />
        </View>
        <View style={styles.speaker}>
          <View style={styles.imageContainer} />
          <Text style={styles.name}>John Doe</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        ListHeaderComponent={listHeader}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};
export default audiolist;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  header: {
    alignItems: "center",
    gap: 25,
  },
  nav: {
    padding: 10,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  speaker: {
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    paddingBottom: 25,
  },
  imageContainer: {
    width: 120,
    aspectRatio: 1 / 1,
    backgroundColor: "white",
    borderRadius: 150,
  },
  name: {
    color: PRIMARY_COLOR,
    fontSize: 18,
    fontWeight: "600",
  },
  infoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  info: {
    gap: 1,
    alignItems: "flex-start",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
  listItem: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
  },
});
