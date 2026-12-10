
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Colors from "../constants/Colors";
import PreviewBanner from "../components/PreviewBanner";

const settings = [
  { title: "Get Verified", icon: "shield-checkmark-outline" as const, route: "/verification" as const },
  { title: "Blocked Users", icon: "ban-outline" as const, route: "/blocked" as const },
  { title: "Community Guidelines", icon: "people-outline" as const, route: "/guidelines" as const },
  { title: "Terms of Service", icon: "document-text-outline" as const, route: "/terms" as const },
  { title: "Privacy Policy", icon: "lock-closed-outline" as const, route: "/privacy" as const },
];

export default function SettingsScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <PreviewBanner />
      <Text style={styles.heading}>Settings</Text>
      <Text style={styles.subtitle}>Manage your LocalLink experience.</Text>

      {settings.map((item) => (
        <TouchableOpacity
          key={item.title}
          style={styles.item}
          onPress={() => router.push(item.route)}
        >
          <View style={styles.icon}>
            <Ionicons name={item.icon} size={21} color={Colors.primary} />
          </View>
          <Text style={styles.itemText}>{item.title}</Text>
          <Ionicons name="chevron-forward" size={19} color="#999" />
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        style={styles.report}
        onPress={() => router.push("/report")}
      >
        <Ionicons name="flag-outline" size={20} color="#D9534F" />
        <Text style={styles.reportText}>Report a Problem</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 20,
    paddingTop: 65,
  },
  heading: {
    fontSize: 28,
    fontWeight: "800",
    color: Colors.text,
  },
  subtitle: {
    color: Colors.secondaryText,
    fontSize: 13,
    marginTop: 6,
    marginBottom: 25,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.primaryLight,
    justifyContent: "center",
    alignItems: "center",
  },
  itemText: {
    flex: 1,
    color: Colors.text,
    fontSize: 13,
    fontWeight: "600",
  },
  report: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 17,
    marginTop: 25,
    backgroundColor: "#FFF2F1",
    borderRadius: 13,
  },
  reportText: {
    color: "#D9534F",
    fontSize: 13,
    fontWeight: "700",
  },
});
