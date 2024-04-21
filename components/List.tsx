import { FlatList, StyleSheet, Text, View } from "react-native";

const numColumns = 2;
const gap = 5;

const List = () => {
  const renderItem = ({ item }: { item: number }) => {
    return (
      <View style={styles.listItem}>
        <Text style={styles.text}>{item}</Text>
      </View>
    );
  };
  return (
    <FlatList
      renderItem={renderItem}
      data={new Array(6).fill(0)}
      numColumns={numColumns}
      contentContainerStyle={{ gap }}
      columnWrapperStyle={{ gap }}
      key={numColumns}
    />
  );
};

export default List;

const styles = StyleSheet.create({
  listItem: {
    flex: 1,
    height: 50,
    backgroundColor: "gray",
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 16,
    fontWeight: "400",
  },
});
