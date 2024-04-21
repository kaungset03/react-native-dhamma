import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { FlatList, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BG_COLOR, PRIMARY_COLOR } from "../../constants/constants";

const HomePage = () => {
  const data = [0, 1, 2];
  const newData = [0, 1, 2, 3, 4, 5];

  const renderItem = ({ item }: { item: number }) => {
    return (
      <View style={styles.playlistItem}>
        <Text>{item}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.main}>
      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <View style={styles.rowContainer}>
            <Text style={styles.greeting}>Good Afternoon</Text>
            <Link href={"/information"} asChild>
              <Ionicons name="information-circle" size={25} />
            </Link>
          </View>
          <View style={styles.listContainer}>
            <View style={styles.list}>
              {data.map((d) => (
                <View key={d} style={styles.listItem}>
                  <Text>{d}</Text>
                </View>
              ))}
            </View>
            <View style={styles.list}>
              {data.map((d) => (
                <View key={d} style={styles.listItem}>
                  <Text>{d}</Text>
                </View>
              ))}
            </View>
          </View>
          <View style={styles.playlistContainer}>
            <Text style={styles.title}>You may Like</Text>
            <FlatList
              contentContainerStyle={{ gap: 10 }}
              horizontal
              showsHorizontalScrollIndicator={false}
              data={newData}
              renderItem={renderItem}
            />
          </View>
          <View style={styles.playlistContainer}>
            <Text style={styles.title}>Updated Playlist</Text>
            <FlatList
              contentContainerStyle={{ gap: 10 }}
              horizontal
              showsHorizontalScrollIndicator={false}
              data={newData}
              renderItem={renderItem}
            />
          </View>
          <View style={styles.playlistContainer}>
            <Text style={styles.title}>Newly Added Playlist</Text>
            <FlatList
              contentContainerStyle={{ gap: 10 }}
              horizontal
              showsHorizontalScrollIndicator={false}
              data={newData}
              renderItem={renderItem}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default HomePage;
const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  scrollContainer: {
    width: "100%",
  },
  container: {
    padding: 10,
    gap: 20,
  },
  rowContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  greeting: {
    fontSize: 24,
    fontWeight: "bold",
    color: PRIMARY_COLOR,
  },
  listContainer: {
    flexDirection: "row",
    gap: 5,
  },
  list: {
    flex: 1,
    gap: 5,
  },
  listItem: {
    backgroundColor: "gray",
    height: 55,
    width: "100%",
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  playlistContainer: {
    gap: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: "500",
    color: PRIMARY_COLOR,
  },
  playlistItem: {
    width: 170,
    aspectRatio: 1 / 1,
    backgroundColor: "gray",
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
  },
});
