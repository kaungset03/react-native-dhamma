import { View, StyleSheet } from "react-native";

import { BG_COLOR } from "../../constants/constants";

const FullscreenPlayerSkeleton = () => {
  return (
    <View style={styles.container}>
      {/* Skeleton loading for title */}
      <View style={styles.titleSkeleton} />
      {/* Skeleton loading for player */}
      <View style={styles.playerSkeleton}>
        <View style={styles.infoContainer}>
          <View style={styles.imgSkeleton} />
          <View style={styles.speakerContainer}>
            <View style={styles.speakerNameSkeleton} />
            <View style={styles.speakerDetailsSkeleton} />
          </View>
        </View>
        <View style={styles.controlsSkeleton}>
          <View style={styles.controlButtonSkeleton} />
          <View style={styles.controlButtonSkeleton} />
          <View style={styles.controlButtonSkeleton} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
    justifyContent: "space-between",
  },
  titleSkeleton: {
    width: "80%",
    height: 20,
    backgroundColor: "white",
    borderRadius: 5,
    alignSelf: "center",
    marginTop: 8,
  },
  playerSkeleton: {
    flex: 1,
    justifyContent: "space-around",
    padding: 16,
  },
  infoContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  imgSkeleton: {
    width: "75%",
    aspectRatio: 1 / 1,
    backgroundColor: "white",
    borderRadius: 10,
    marginBottom: 16,
  },
  speakerContainer: {
    width: "100%",
    alignItems: "center",
  },
  speakerNameSkeleton: {
    width: "75%",
    height: 20,
    backgroundColor: "white", // Light gray
    borderRadius: 5,
    marginBottom: 8,
  },
  speakerDetailsSkeleton: {
    width: "70%",
    height: 20,
    backgroundColor: "white",
    borderRadius: 5,
  },
  controlsSkeleton: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 16,
  },
  controlButtonSkeleton: {
    width: 50,
    height: 50,
    backgroundColor: "white",
    borderRadius: 50,
  },
});

export default FullscreenPlayerSkeleton;
