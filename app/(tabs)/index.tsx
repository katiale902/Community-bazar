
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  RefreshControl,
  View,
  Text,
  ScrollView,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import RequestCard, { Request } from "../../components/RequestCard";
import Colors from "../../constants/Colors";
import { fetchOpenRequests } from "../../lib/requests";

const categories = [
  { name: "Home", icon: "home-outline" as const },
  { name: "Pets", icon: "paw-outline" as const },
  { name: "Repairs", icon: "hammer-outline" as const },
  { name: "Shopping", icon: "bag-outline" as const },
  { name: "Lessons", icon: "book-outline" as const },
  { name: "Other", icon: "grid-outline" as const },
];

export default function HomeScreen() {
  const router = useRouter();
  const [requests, setRequests] = useState<Request[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setRequests(await fetchOpenRequests());
      setError(null);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Reload whenever the tab comes back into view, e.g. after posting.
  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />
      }
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>Local<Text style={styles.logoAccent}>Link.</Text></Text>
          <Text style={styles.welcome}>Your community, connected.</Text>
        </View>

        <TouchableOpacity style={styles.notification}>
          <Ionicons name="notifications-outline" size={23} color={Colors.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.location}>
        <Ionicons name="location" size={16} color={Colors.primary} />
        <Text style={styles.locationText}>Chicago, IL</Text>
        <Ionicons name="chevron-down" size={15} color={Colors.secondaryText} />
      </View>

      <View style={styles.hero}>
        <Text style={styles.heroTitle}>
          What do you need{"\n"}help with today?
        </Text>
        <Text style={styles.heroSubtitle}>
          Ask your community. Find local solutions.
        </Text>

        <TouchableOpacity
          style={styles.postButton}
          onPress={() => router.push("/post")}
        >
          <Ionicons name="add-circle-outline" size={20} color="white" />
          <Text style={styles.postButtonText}>Post a Request</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.search}>
        <Ionicons name="search-outline" size={20} color={Colors.secondaryText} />
        <TextInput
          placeholder="Search requests, services, and more..."
          placeholderTextColor="#9999A3"
          style={styles.searchInput}
          onFocus={() => router.push("/explore")}
        />
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Browse Categories</Text>
        <TouchableOpacity onPress={() => router.push("/explore")}>
          <Text style={styles.seeAll}>See all</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.categories}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category.name}
            style={styles.categoryItem}
            onPress={() => router.push("/explore")}
          >
            <View style={styles.categoryIcon}>
              <Ionicons name={category.icon} size={23} color={Colors.primary} />
            </View>
            <Text style={styles.categoryName}>{category.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Nearby Requests</Text>
        <TouchableOpacity onPress={() => router.push("/explore")}>
          <Text style={styles.seeAll}>View all</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator color={Colors.primary} style={{ marginVertical: 30 }} />
      ) : error ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Couldn't load requests</Text>
          <Text style={styles.emptyText}>{error}</Text>
          <TouchableOpacity onPress={load}>
            <Text style={styles.seeAll}>Try again</Text>
          </TouchableOpacity>
        </View>
      ) : requests.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>No requests yet</Text>
          <Text style={styles.emptyText}>Be the first to ask your community for help.</Text>
        </View>
      ) : (
        requests.map((request) => <RequestCard key={request.id} request={request} />)
      )}

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  emptyState: {
    alignItems: "center",
    gap: 6,
    padding: 24,
    borderRadius: 16,
    backgroundColor: Colors.surface,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.text,
  },
  emptyText: {
    fontSize: 13,
    color: Colors.secondaryText,
    textAlign: "center",
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 60,
  },
  logo: {
    fontSize: 27,
    fontWeight: "800",
    color: Colors.text,
  },
  logoAccent: {
    color: Colors.primary,
  },
  welcome: {
    color: Colors.secondaryText,
    fontSize: 12,
    marginTop: 3,
  },
  notification: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  location: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 25,
  },
  locationText: {
    color: Colors.text,
    fontWeight: "600",
    fontSize: 13,
  },
  hero: {
    backgroundColor: Colors.primary,
    borderRadius: 22,
    padding: 22,
    marginTop: 20,
  },
  heroTitle: {
    fontSize: 25,
    color: "white",
    fontWeight: "800",
    lineHeight: 33,
  },
  heroSubtitle: {
    color: "#E2DFFF",
    fontSize: 13,
    marginTop: 9,
  },
  postButton: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 20,
  },
  postButtonText: {
    color: Colors.primary,
    fontWeight: "700",
  },
  search: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
    marginTop: 22,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 12,
    color: Colors.text,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 27,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: Colors.text,
  },
  seeAll: {
    color: Colors.primary,
    fontSize: 12,
    fontWeight: "700",
  },
  categories: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  categoryItem: {
    width: "31%",
    alignItems: "center",
    marginBottom: 17,
  },
  categoryIcon: {
    backgroundColor: Colors.primaryLight,
    height: 57,
    width: 57,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  categoryName: {
    color: Colors.text,
    fontSize: 11,
    fontWeight: "600",
    marginTop: 7,
  },
});
