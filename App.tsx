import { Text, View } from "react-native";
import SvgExample from "./SvgExample";

export default function () {
  return (
    <View>
      <Text>Hello</Text>
      <View style={{backgroundColor: 'red', width: 500, height: 500}} />
      <SvgExample />
    </View>
  )
}
