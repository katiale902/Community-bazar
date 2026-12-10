
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import RequestCard, { Request } from "../../components/RequestCard";
import Colors from "../../constants/Colors";
import PreviewBanner from "../../components/PreviewBanner";

const requests: Request[] = [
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
    posted: "4 hours ago",
  },
  {
    id: "3",
    title: "Looking for a photographer",
    description: "Need someone for family pictures.",
    category: "Photography",
    location: "Panama City Beach",
    budget: "Flexible",
    posted: "Yesterday",
  },
];

export default function ExploreScreen() {
  const [search, setSearch] = useState("");

  const filtered = requests.filter((request) =>
    `${request.title} ${request.description} ${request.category} ${request.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <PreviewBanner />
      <Text style={styles.heading}>Explore</Text>
      <Text style={styles.subtitle}>
        Discover what your community needs.
      </Text>

      <View style={styles.search}>
        <Ionicons name="search-outline" size={20} color="#888" />
        <TextInput
          placeholder="Search local requests..."
          value={search}
          onChangeText={setSearch}
          style={styles.input}
        />
      </View>

      <Text style={styles.results}>
        {filtered.length} community requests
      </Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        {filtered.map((request) => (
          <RequestCard key={request.id} request={request} />
        ))}

        {filtered.length === 0 && (
          <Text style={styles.empty}>
            No requests found. Try another search.
          </Text>
        )}
      </ScrollView>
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
    fontSize: 29,
    fontWeight: "800",
    color: Colors.text,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.secondaryText,
    marginTop: 5,
  },
  search: {
    height: 52,
    backgroundColor: Colors.surface,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    gap: 10,
    marginTop: 22,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    color: Colors.text,
    fontSize: 14,
  },
  results: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.text,
    marginBottom: 15,
  },
  empty: {
    textAlign: "center",
    marginTop: 50,
    color: Colors.secondaryText,
  },
});
