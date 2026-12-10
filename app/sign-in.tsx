import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { supabase } from "../lib/supabase";
import Colors from "../constants/Colors";

type Mode = "sign-in" | "sign-up";

export default function SignInScreen() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("sign-in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const submit = async () => {
    setError(null);
    setNotice(null);
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail.includes("@")) return setError("Enter a valid email address.");
    if (password.length < 8) return setError("Password must be at least 8 characters.");

    setBusy(true);
    if (mode === "sign-in") {
      const { error: err } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });
      if (err) setError(err.message);
      // On success the root layout switches screens automatically.
    } else {
      const { data, error: err } = await supabase.auth.signUp({ email: cleanEmail, password });
      if (err) setError(err.message);
      else if (!data.session) {
        setNotice("Check your email to confirm your account, then sign in.");
        setMode("sign-in");
      }
    }
    setBusy(false);
  };

  const resetPassword = async () => {
    setError(null);
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail.includes("@")) return setError("Enter your email first.");
    const { error: err } = await supabase.auth.resetPasswordForEmail(cleanEmail);
    if (err) setError(err.message);
    else setNotice("If that email has an account, a reset link is on its way.");
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.logo}>
          Local<Text style={styles.logoAccent}>Link.</Text>
        </Text>
        <Text style={styles.heading}>
          {mode === "sign-in" ? "Welcome back" : "Create your account"}
        </Text>
        <Text style={styles.subtitle}>
          {mode === "sign-in"
            ? "Sign in to see what your community needs."
            : "Join to post requests and help your neighbors."}
        </Text>

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          textContentType="emailAddress"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          placeholder="At least 8 characters"
          secureTextEntry
          autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
          textContentType={mode === "sign-in" ? "password" : "newPassword"}
        />

        {error && (
          <Text style={styles.error} accessibilityRole="alert">
            {error}
          </Text>
        )}
        {notice && <Text style={styles.notice}>{notice}</Text>}

        <TouchableOpacity
          style={[styles.button, busy && { opacity: 0.6 }]}
          onPress={submit}
          disabled={busy}
          accessibilityRole="button"
        >
          {busy ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.buttonText}>
              {mode === "sign-in" ? "Sign in" : "Create account"}
            </Text>
          )}
        </TouchableOpacity>

        {mode === "sign-in" && (
          <TouchableOpacity onPress={resetPassword} style={styles.linkRow}>
            <Text style={styles.link}>Forgot password?</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          onPress={() => {
            setMode(mode === "sign-in" ? "sign-up" : "sign-in");
            setError(null);
            setNotice(null);
          }}
          style={styles.linkRow}
        >
          <Text style={styles.secondary}>
            {mode === "sign-in" ? "New here? " : "Already have an account? "}
            <Text style={styles.link}>{mode === "sign-in" ? "Create an account" : "Sign in"}</Text>
          </Text>
        </TouchableOpacity>

        <View style={styles.legal}>
          <Text style={styles.legalText}>
            By continuing you agree to the{" "}
            <Text style={styles.legalLink} onPress={() => router.push("/terms")}>
              Terms
            </Text>{" "}
            and{" "}
            <Text style={styles.legalLink} onPress={() => router.push("/privacy")}>
              Privacy Policy
            </Text>
            .
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 60,
    backgroundColor: Colors.background,
  },
  logo: { fontSize: 22, fontWeight: "800", color: Colors.text },
  logoAccent: { color: Colors.primary },
  heading: { fontSize: 28, fontWeight: "800", color: Colors.text, marginTop: 28 },
  subtitle: { fontSize: 14, color: Colors.secondaryText, marginTop: 6 },
  label: { fontSize: 14, fontWeight: "700", color: Colors.text, marginTop: 22, marginBottom: 8 },
  input: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 15,
    fontSize: 15,
    color: Colors.text,
  },
  error: { color: "#C2362F", fontSize: 13, marginTop: 14 },
  notice: { color: Colors.success, fontSize: 13, marginTop: 14 },
  button: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    padding: 17,
    alignItems: "center",
    marginTop: 24,
  },
  buttonText: { color: "white", fontWeight: "800", fontSize: 15 },
  linkRow: { alignItems: "center", marginTop: 16 },
  link: { color: Colors.primary, fontWeight: "700", fontSize: 13 },
  secondary: { color: Colors.secondaryText, fontSize: 13 },
  legal: { marginTop: 32 },
  legalText: { color: Colors.secondaryText, fontSize: 11, textAlign: "center", lineHeight: 17 },
  legalLink: { color: Colors.text, textDecorationLine: "underline" },
});
