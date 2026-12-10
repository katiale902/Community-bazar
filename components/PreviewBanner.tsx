import { StyleSheet, Text, View } from "react-native";
import Colors from "../constants/Colors";

/** Marks a screen that still shows sample data and saves nothing. Remove it once the screen is connected. */
export default function PreviewBanner() {
  return (
    <View style={styles.banner} accessibilityRole="text">
      <Text style={styles.text}>Preview · sample data, changes aren't saved yet</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    alignSelf: "flex-start",
    backgroundColor: "#FFF4E0",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 12,
  },
  text: { fontSize: 11, fontWeight: "600", color: "#8A5A00" },
});
