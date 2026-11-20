
import { Alert, View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Colors from "../constants/Colors";

export type Request = {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  budget: string;
  posted: string;
};

export default function RequestCard({ request }: { request: Request }) {
  const router = useRouter();
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() => {
        if (request.id === "1") router.push(`/request/${request.id}`);
        else Alert.alert("Coming soon", "Details for this request are not available yet.");
      }}
    >
      <View style={styles.topRow}>
        <View style={styles.category}>
          <Text style={styles.categoryText}>{request.category}</Text>
        </View>
        <Text style={styles.posted}>{request.posted}</Text>
      </View>

      <Text style={styles.title}>{request.title}</Text>

      <Text style={styles.description}>
        {request.description}
      </Text>

      <View style={styles.bottomRow}>
        <View style={styles.location}>
          <Ionicons name="location-outline" size={15} color={Colors.secondaryText} />
          <Text style={styles.locationText}>{request.location}</Text>
        </View>

        <Text style={styles.budget}>{request.budget}</Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.open}>● Open Request</Text>
        <Text style={styles.view}>View Details →</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  category: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  categoryText: {
    color: Colors.primary,
    fontSize: 11,
    fontWeight: "700",
  },
  posted: {
    fontSize: 11,
    color: Colors.secondaryText,
  },
  title: {
    fontSize: 17,
    fontWeight: "700",
    color: Colors.text,
    marginTop: 13,
  },
  description: {
    fontSize: 13,
    color: Colors.secondaryText,
    lineHeight: 20,
    marginTop: 6,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
  },
  location: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  locationText: {
    color: Colors.secondaryText,
    fontSize: 12,
  },
  budget: {
    fontSize: 13,
    color: Colors.text,
    fontWeight: "700",
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    marginTop: 14,
    paddingTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  open: {
    fontSize: 11,
    color: Colors.success,
    fontWeight: "600",
  },
  view: {
    fontSize: 11,
    color: Colors.primary,
    fontWeight: "700",
  },
});
