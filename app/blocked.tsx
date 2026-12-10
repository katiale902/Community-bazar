
import { View, Text, ScrollView, StyleSheet, Alert } from "react-native";
import { useState } from "react";
import { TouchableOpacity } from "react-native";
import Colors from "../constants/Colors";
import PreviewBanner from "../components/PreviewBanner";

const initialUsers = [
  { id: "1", name: "Example User", username: "@exampleuser" },
  { id: "2", name: "Sample Account", username: "@sampleaccount" },
];

export default function BlockedScreen() {
  const [users, setUsers] = useState(initialUsers);

  const unblock = (id: string) => {
    Alert.alert("Unblock user?", "This user will be removed from your blocked list.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Unblock",
        onPress: () => setUsers((old) => old.filter((user) => user.id !== id)),
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <PreviewBanner />
      <Text style={styles.heading}>Blocked Users</Text>
      <Text style={styles.subtitle}>
        Manage accounts you have chosen to block.
      </Text>

      {users.map((user) => (
        <View key={user.id} style={styles.card}>
          <View style={styles.avatar}>
            <Text style={styles.initial}>{user.name[0]}</Text>
          </View>

          <View style={styles.details}>
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.username}>{user.username}</Text>
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={() => unblock(user.id)}
          >
            <Text style={styles.buttonText}>Unblock</Text>
          </TouchableOpacity>
        </View>
      ))}

      {users.length === 0 && (
        <Text style={styles.empty}>You haven't blocked anyone.</Text>
      )}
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
  },
  subtitle: {
    fontSize: 13,
    color: Colors.secondaryText,
    marginTop: 6,
    marginBottom: 25,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: 12,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 24,
    backgroundColor: Colors.primaryLight,
    justifyContent: "center",
    alignItems: "center",
  },
  initial: {
    color: Colors.primary,
    fontWeight: "800",
    fontSize: 18,
  },
  details: {
    flex: 1,
  },
  name: {
    color: Colors.text,
    fontSize: 13,
    fontWeight: "700",
  },
  username: {
    color: Colors.secondaryText,
    fontSize: 11,
    marginTop: 4,
  },
  button: {
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 9,
  },
  buttonText: {
    color: Colors.text,
    fontSize: 11,
    fontWeight: "700",
  },
  empty: {
    textAlign: "center",
    marginTop: 50,
    color: Colors.secondaryText,
  },
});
