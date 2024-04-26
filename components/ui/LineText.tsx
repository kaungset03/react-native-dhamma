import { StyleProp, Text, TextStyle } from "react-native";

type LineTextProps = {
  numOfLine: number;
  style?: StyleProp<TextStyle>;
  children: React.ReactNode;
};

const LineText = ({ numOfLine, style, children }: LineTextProps) => {
  return (
    <Text
      numberOfLines={numOfLine}
      textBreakStrategy="simple"
      lineBreakMode="tail"
      style={style}
    >
      {children}
    </Text>
  );
};
export default LineText;
