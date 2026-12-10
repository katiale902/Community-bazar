
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import RequestCard, { Request } from "../components/RequestCard";
import Colors from "../constants/Colors";
import { TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import PreviewBanner from "../components/PreviewBanner";

const savedRequests: Request[] = [
  {
    id: "1",
    title: "Looking for lawn care",
    description: "Need someone to mow my lawn this weekend.",
    category: "Home Services",
    location: "Chicago, IL",
    budget: "$30–$50",
    posted: "2 hours ago",
  },
  {
    id: "2",
    title: "Need a dog sitter",
    description: "Looking for someone to watch my dog Saturday.",
    category: "Pets",
    location: "Panama City",
    budget: "$40",
    posted: "Yesterday",
  },
];

export default function SavedScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <PreviewBanner />
      <TouchableOpacity onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color={Colors.text} />
      </TouchableOpacity>

      <Text style={styles.heading}>Saved Requests</Text>
      <Text style={styles.subtitle}>
        Requests you want to come back to.
      </Text>

      <View style={{ marginTop: 25 }}>
        {savedRequests.map((request) => (
          <RequestCard key={request.id} request={request} />
        ))}
      </View>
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
    fontSize: 13,
    color: Colors.secondaryText,
    marginTop: 6,
  },
});
