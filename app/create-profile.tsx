import { useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { supabase } from "../lib/supabase";
import { useAuth } from "../lib/auth";
import Colors from "../constants/Colors";

export default function CreateProfileScreen() {
  const { session, refreshProfile, signOut } = useAuth();
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const save = async () => {
    const displayName = name.trim();
    // Mirrors the check constraint on public.profiles.display_name.
    if (displayName.length < 2 || displayName.length > 80) {
      return setError("Name must contain 2–80 characters.");
    }
    if (!session) return;

    setBusy(true);
    setError(null);
    const { error: err } = await supabase
      .from("profiles")
      .insert({ id: session.user.id, display_name: displayName });
    if (err) {
      setError(err.message);
      setBusy(false);
      return;
    }
    await refreshProfile();
    // The root layout moves to the app once the profile loads.
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>What should neighbors call you?</Text>
      <Text style={styles.subtitle}>This name appears on your requests and messages.</Text>

      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Your name"
        autoComplete="name"
        textContentType="name"
        maxLength={80}
      />

      {error && (
        <Text style={styles.error} accessibilityRole="alert">
          {error}
        </Text>
      )}

      <TouchableOpacity
        style={[styles.button, busy && { opacity: 0.6 }]}
        onPress={save}
        disabled={busy}
        accessibilityRole="button"
      >
        {busy ? <ActivityIndicator color="white" /> : <Text style={styles.buttonText}>Continue</Text>}
      </TouchableOpacity>

      <TouchableOpacity onPress={signOut} style={styles.linkRow}>
        <Text style={styles.link}>Sign out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    backgroundColor: Colors.background,
  },
  heading: { fontSize: 26, fontWeight: "800", color: Colors.text },
  subtitle: { fontSize: 14, color: Colors.secondaryText, marginTop: 6, marginBottom: 24 },
  input: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 15,
    fontSize: 15,
    color: Colors.text,
  },
  error: { color: "#C2362F", fontSize: 13, marginTop: 14 },
  button: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    padding: 17,
    alignItems: "center",
    marginTop: 24,
  },
  buttonText: { color: "white", fontWeight: "800", fontSize: 15 },
  linkRow: { alignItems: "center", marginTop: 16 },
  link: { color: Colors.secondaryText, fontWeight: "600", fontSize: 13 },
});
