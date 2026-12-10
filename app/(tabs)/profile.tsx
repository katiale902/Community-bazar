
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Colors from "../../constants/Colors";
import { useAuth } from "../../lib/auth";

const menuItems = [
  { title: "Edit Profile", icon: "person-outline" as const },
  { title: "My Requests", icon: "document-text-outline" as const },
  { title: "My Offers", icon: "hand-left-outline" as const },
  { title: "Saved Requests", icon: "bookmark-outline" as const },
  { title: "Business Profile", icon: "briefcase-outline" as const },
  { title: "Settings", icon: "settings-outline" as const },
  { title: "Help & Support", icon: "help-circle-outline" as const },
];
export default function ProfileScreen() {
  const router = useRouter();
  const { profile, session, signOut } = useAuth();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>My Profile</Text>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={38} color={Colors.primary} />
        </View>

        <Text style={styles.name}>{profile?.display_name ?? "Your Name"}</Text>
        <Text style={styles.member}>{session?.user.email ?? "Community Member"}</Text>

        <Text style={styles.location}>
          <Ionicons name="location-outline" size={13} />
          {" "}Your City
        </Text>

        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Requests</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.stat}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Offers</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.stat}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Reviews</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Account</Text>

      {menuItems.map((item) => (
        <TouchableOpacity
          key={item.title}
          style={styles.menuItem}
          onPress={() => {
            if (item.title === "Saved Requests") router.push("/saved");
            else if (item.title === "Business Profile") router.push("/business");
            else if (item.title === "Settings") router.push("/settings");
            else if (item.title === "Help & Support") router.push("/report");
            else Alert.alert("Coming soon", "This profile feature is not available yet.");
          }}
        >
          <View style={styles.menuIcon}>
            <Ionicons name={item.icon} size={20} color={Colors.primary} />
          </View>

          <Text style={styles.menuText}>{item.title}</Text>

          <Ionicons name="chevron-forward" size={18} color="#999" />
        </TouchableOpacity>
      ))}

      <TouchableOpacity style={styles.menuItem} onPress={signOut} accessibilityRole="button">
        <View style={styles.menuIcon}>
          <Ionicons name="log-out-outline" size={20} color={Colors.primary} />
        </View>
        <Text style={styles.menuText}>Sign out</Text>
      </TouchableOpacity>

      <Text style={styles.version}>LocalLink Version 1.0.0</Text>
      <View style={{ height: 35 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: 20,
    paddingTop: 65,
  },
  heading: {
    fontSize: 28,
    fontWeight: "800",
    color: Colors.text,
  },
  profileCard: {
    alignItems: "center",
    paddingVertical: 25,
    marginTop: 15,
    backgroundColor: Colors.surface,
    borderRadius: 20,
  },
  avatar: {
    width: 85,
    height: 85,
    borderRadius: 45,
    backgroundColor: Colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  name: {
    fontSize: 20,
    fontWeight: "800",
    color: Colors.text,
    marginTop: 12,
  },
  member: {
    fontSize: 12,
    color: Colors.secondaryText,
    marginTop: 4,
  },
  location: {
    color: Colors.secondaryText,
    fontSize: 12,
    marginTop: 9,
  },
  editButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 10,
    marginTop: 15,
  },
  editText: {
    color: "white",
    fontWeight: "700",
    fontSize: 12,
  },
  stats: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    padding: 20,
    marginTop: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 16,
  },
  stat: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "800",
    color: Colors.text,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.secondaryText,
    marginTop: 4,
  },
  divider: {
    width: 1,
    height: 30,
    backgroundColor: Colors.border,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: Colors.text,
    marginTop: 28,
    marginBottom: 10,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: Colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  menuText: {
    flex: 1,
    fontSize: 13,
    fontWeight: "600",
    color: Colors.text,
  },
  version: {
    color: Colors.secondaryText,
    fontSize: 11,
    textAlign: "center",
    marginTop: 25,
  },
});
