import { ScrollView, StyleSheet, Text, View } from "react-native";
import Colors from "../constants/Colors";

/** Shown instead of the app until `.env` holds the Supabase project values. */
export default function SetupRequired() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Connect Supabase</Text>
      <Text style={styles.body}>
        This app needs a Supabase project before it can run. See “Set up your own copy” in the
        README for the full steps.
      </Text>
      <View style={styles.steps}>
        <Text style={styles.step}>1. Copy .env.example to .env</Text>
        <Text style={styles.step}>2. Fill in EXPO_PUBLIC_SUPABASE_URL</Text>
        <Text style={styles.step}>3. Fill in EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY</Text>
        <Text style={styles.step}>4. Restart with npm start</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 28,
    backgroundColor: Colors.background,
  },
  heading: { fontSize: 26, fontWeight: "800", color: Colors.text },
  body: { fontSize: 14, color: Colors.secondaryText, lineHeight: 21, marginTop: 10 },
  steps: {
    marginTop: 22,
    padding: 16,
    borderRadius: 14,
    backgroundColor: Colors.surface,
    gap: 8,
  },
  step: { fontSize: 13, color: Colors.text },
});
