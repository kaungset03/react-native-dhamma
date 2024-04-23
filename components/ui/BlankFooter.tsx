import { StyleSheet, View } from "react-native";

type BlankFooterProps = {
  number?: number;
};

const BlankFooter = ({ number = 2 }: BlankFooterProps) => {
  return (
    <>
      {Array.from({ length: number }, (_, index) => index + 1).map((item) => (
        <View key={item} style={styles.footer} />
      ))}
    </>
  );
};
export default BlankFooter;
const styles = StyleSheet.create({
  footer: {
    width: "50%",
    height: 50,
  },
});
