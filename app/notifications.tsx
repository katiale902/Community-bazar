
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { TouchableOpacity } from "react-native";
import Colors from "../constants/Colors";
import PreviewBanner from "../components/PreviewBanner";

const notifications = [
  {
    id: "1",
    title: "New offer received",
    description: "Sarah sent you an offer for your request.",
    time: "10 minutes ago",
    icon: "hand-left-outline" as const,
  },
  {
    id: "2",
    title: "New message",
    description: "You received a message from Mike.",
    time: "1 hour ago",
    icon: "chatbubble-outline" as const,
  },
  {
    id: "3",
    title: "Welcome to LocalLink!",
    description: "Start connecting with your local community.",
    time: "Yesterday",
    icon: "people-outline" as const,
  },
];

export default function NotificationsScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <PreviewBanner />
      <TouchableOpacity onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color={Colors.text} />
      </TouchableOpacity>

      <Text style={styles.heading}>Notifications</Text>
      <Text style={styles.subtitle}>Stay up to date with your community.</Text>

      {notifications.map((item) => (
        <View key={item.id} style={styles.card}>
          <View style={styles.icon}>
            <Ionicons name={item.icon} size={22} color={Colors.primary} />
          </View>

          <View style={styles.content}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
            <Text style={styles.time}>{item.time}</Text>
          </View>
        </View>
      ))}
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
    fontSize: 27,
    fontWeight: "800",
    color: Colors.text,
    marginTop: 25,
  },
  subtitle: {
    color: Colors.secondaryText,
    fontSize: 13,
    marginTop: 6,
    marginBottom: 20,
  },
  card: {
    flexDirection: "row",
    gap: 13,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  icon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: Colors.primaryLight,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.text,
  },
  description: {
    fontSize: 12,
    color: Colors.secondaryText,
    marginTop: 5,
    lineHeight: 18,
  },
  time: {
    fontSize: 10,
    color: Colors.secondaryText,
    marginTop: 8,
  },
});
