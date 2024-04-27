import { Entypo } from "@expo/vector-icons";
import { Link } from "expo-router";
import { StyleSheet } from "react-native";

import { PRIMARY_COLOR } from "../../constants/constants";

const BackCircleBtn = () => {
  return (
    <Link href=".." style={styles.btn}>
      <Entypo name="chevron-left" size={25} color={PRIMARY_COLOR} />
    </Link>
  );
};
export default BackCircleBtn;
const styles = StyleSheet.create({
  btn: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: PRIMARY_COLOR,
    alignSelf: "flex-start",
    padding: 6,
    borderRadius: 50,
  },
});
