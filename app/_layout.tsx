import { ActivityIndicator, View } from "react-native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { AuthProvider, useAuth } from "../lib/auth";
import { isSupabaseConfigured } from "../lib/supabase";
import SetupRequired from "../components/SetupRequired";
import Colors from "../constants/Colors";

function RootStack() {
  const { loading, session, profile } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator color={Colors.primary} />
      </View>
    );
  }

  const signedIn = session !== null;
  const ready = signedIn && profile !== null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Signed in with a profile: the full app. */}
      <Stack.Protected guard={ready}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>

      {/* Signed in but no profile yet: pick a display name. */}
      <Stack.Protected guard={signedIn && !ready}>
        <Stack.Screen name="create-profile" />
      </Stack.Protected>

      {/* Signed out. */}
      <Stack.Protected guard={!signedIn}>
        <Stack.Screen name="sign-in" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      {isSupabaseConfigured ? (
        <AuthProvider>
          <RootStack />
        </AuthProvider>
      ) : (
        <SetupRequired />
      )}
    </>
  );
}
