import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { AntDesign, Entypo } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link } from "expo-router";
import { BG_COLOR, PRIMARY_COLOR } from "../../constants/constants";

const AudiolistPage = () => {
  const data = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
  const renderItem = ({ item }: { item: number }) => {
    return (
      <Link href={"/player"} asChild>
        <Pressable style={styles.listItem}>
          <View style={styles.info}>
            <AntDesign name="playcircleo" size={30} color={PRIMARY_COLOR}/>
            <View>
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

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.rowFlex}>
          <Link href={".."} style={styles.btn}>
            <Entypo name="chevron-left" size={25} color={PRIMARY_COLOR}/>
          </Link>
          <Entypo name="heart-outlined" size={30} color={PRIMARY_COLOR} />
        </View>
        <View style={styles.infoContainer}>
          <View style={styles.img} />
          <View style={[styles.infoContainer, styles.speakerContainer]}>
            <Text style={styles.title}>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
            </Text>
            <Text style={styles.speaker}>Lorem, ipsum.</Text>
          </View>
        </View>
      </View>
      <FlatList
        data={data}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};
export default AudiolistPage;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  rowFlex: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 10,
  },
  header: {
    height: 280,
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 10,
  },
  infoContainer: {
    alignItems: "center",
    gap: 15,
  },
  speakerContainer: {
    gap: 3,
  },
  img: {
    width: 120,
    height: 120,
    backgroundColor: "white",
    borderRadius: 120,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  speaker: {
    fontSize: 16,
  },
  listItem: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
  },
  info: { flexDirection: "row", alignItems: "center", gap: 10 },
  btn: {
    borderWidth: 1,
    borderColor: PRIMARY_COLOR,
    alignSelf: "flex-start",
    padding: 8,
    borderRadius: 50,
  },
});
