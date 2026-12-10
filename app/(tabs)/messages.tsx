
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "../../constants/Colors";
import PreviewBanner from "../../components/PreviewBanner";

const conversations = [
  {
    id: "1",
    name: "Sarah Johnson",
    message: "I can help with your lawn this weekend!",
    time: "10:42 AM",
    unread: true,
    initial: "S",
  },
  {
    id: "2",
    name: "Mike's Home Services",
    message: "Thanks for reaching out. Here's my estimate.",
    time: "Yesterday",
    unread: false,
    initial: "M",
  },
  {
    id: "3",
    name: "Emily Parker",
    message: "Are you still looking for a dog sitter?",
    time: "Yesterday",
    unread: true,
    initial: "E",
  },
];

export default function MessagesScreen() {
  return (
    <View style={styles.container}>
      <PreviewBanner />
      <Text style={styles.heading}>Messages</Text>
      <Text style={styles.subtitle}>
        Connect with your community.
      </Text>

      <FlatList
        data={conversations}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingTop: 20 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.conversation}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{item.initial}</Text>
            </View>

            <View style={styles.messageContent}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.message} numberOfLines={1}>
                {item.message}
              </Text>
            </View>

            <View style={styles.right}>
              <Text style={styles.time}>{item.time}</Text>
              {item.unread && <View style={styles.dot} />}
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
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
  subtitle: {
    fontSize: 13,
    color: Colors.secondaryText,
    marginTop: 5,
  },
  conversation: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 17,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: 12,
  },
  avatar: {
    width: 49,
    height: 49,
    borderRadius: 25,
    backgroundColor: Colors.primaryLight,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: Colors.primary,
    fontSize: 18,
    fontWeight: "800",
  },
  messageContent: {
    flex: 1,
  },
  name: {
    color: Colors.text,
    fontSize: 14,
    fontWeight: "700",
  },
  message: {
    color: Colors.secondaryText,
    fontSize: 12,
    marginTop: 5,
  },
  right: {
    alignItems: "flex-end",
    gap: 9,
  },
  time: {
    color: Colors.secondaryText,
    fontSize: 10,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: Colors.primary,
  },
});
