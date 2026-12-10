
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "../../constants/Colors";
import PreviewBanner from "../../components/PreviewBanner";

export default function RequestDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  return (
    <ScrollView style={styles.container}>
      <PreviewBanner />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={25} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Request Details</Text>
        <TouchableOpacity
          onPress={() => Alert.alert("Report", "Reporting will be available soon.")}
        >
          <Ionicons name="ellipsis-horizontal" size={24} color={Colors.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.category}>
        <Text style={styles.categoryText}>HOME SERVICES</Text>
      </View>

      <Text style={styles.title}>Looking for lawn care</Text>

      <View style={styles.location}>
        <Ionicons name="location-outline" size={17} color={Colors.secondaryText} />
        <Text style={styles.locationText}>Chicago, IL</Text>
      </View>

      <View style={styles.status}>
        <View style={styles.dot} />
        <Text style={styles.statusText}>Open Request</Text>
      </View>

      <Text style={styles.sectionTitle}>Description</Text>
      <Text style={styles.description}>
        I'm looking for someone reliable to mow my lawn this weekend.
        The yard is a standard residential size. Please reach out with
        your availability and estimated price.
      </Text>

      <View style={styles.infoCard}>
        <View>
          <Text style={styles.infoLabel}>Estimated Budget</Text>
          <Text style={styles.price}>$30–$50</Text>
        </View>
        <View>
          <Text style={styles.infoLabel}>Posted</Text>
          <Text style={styles.infoValue}>2 hours ago</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Posted By</Text>

      <View style={styles.userCard}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={25} color={Colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.userName}>Community Member</Text>
          <Text style={styles.userDescription}>LocalLink member</Text>
        </View>
        <Ionicons name="chevron-forward" size={19} color="#999" />
      </View>

      <TouchableOpacity
        style={styles.offerButton}
        onPress={() => router.push(`/offer/${id}`)}
      >
        <Ionicons name="hand-left-outline" size={19} color="white" />
        <Text style={styles.offerText}>Respond to Request</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.saveButton}
        onPress={() => Alert.alert("Saved", "Saved request functionality is coming soon.")}
      >
        <Ionicons name="bookmark-outline" size={18} color={Colors.primary} />
        <Text style={styles.saveText}>Save Request</Text>
      </TouchableOpacity>

      <Text style={styles.requestId}>Request ID: {id}</Text>
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: 20,
  },
  header: {
    marginTop: 60,
    marginBottom: 30,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: Colors.text,
  },
  category: {
    alignSelf: "flex-start",
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },
  categoryText: {
    color: Colors.primary,
    fontSize: 11,
    fontWeight: "800",
  },
  title: {
    fontSize: 27,
    fontWeight: "800",
    color: Colors.text,
    marginTop: 18,
  },
  location: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 12,
  },
  locationText: {
    color: Colors.secondaryText,
    fontSize: 13,
  },
  status: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 5,
    backgroundColor: Colors.success,
  },
  statusText: {
    color: Colors.success,
    fontSize: 12,
    fontWeight: "700",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: Colors.text,
    marginTop: 30,
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: Colors.secondaryText,
    lineHeight: 23,
  },
  infoCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 18,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    marginTop: 25,
  },
  infoLabel: {
    color: Colors.secondaryText,
    fontSize: 11,
  },
  price: {
    fontSize: 19,
    fontWeight: "800",
    color: Colors.text,
    marginTop: 7,
  },
  infoValue: {
    color: Colors.text,
    fontWeight: "700",
    marginTop: 7,
    fontSize: 13,
  },
  userCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 15,
    backgroundColor: Colors.surface,
    borderRadius: 15,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: Colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  userName: {
    color: Colors.text,
    fontWeight: "700",
    fontSize: 13,
  },
  userDescription: {
    color: Colors.secondaryText,
    fontSize: 11,
    marginTop: 4,
  },
  offerButton: {
    backgroundColor: Colors.primary,
    padding: 17,
    borderRadius: 13,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 9,
    marginTop: 28,
  },
  offerText: {
    color: "white",
    fontWeight: "800",
  },
  saveButton: {
    borderWidth: 1,
    borderColor: Colors.primary,
    padding: 16,
    borderRadius: 13,
    flexDirection: "row",
    justifyContent: "center",
    gap: 9,
    marginTop: 12,
  },
  saveText: {
    color: Colors.primary,
    fontWeight: "700",
  },
  requestId: {
    color: Colors.secondaryText,
    fontSize: 10,
    textAlign: "center",
    marginTop: 20,
  },
});
