
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Colors from "../../constants/Colors";
import PreviewBanner from "../../components/PreviewBanner";

const services = [
  "Home Repairs",
  "Painting",
  "Maintenance",
  "Handyman Services",
];

export default function BusinessScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <PreviewBanner />
      <TouchableOpacity onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color={Colors.text} />
      </TouchableOpacity>

      <View style={styles.cover}>
        <View style={styles.businessIcon}>
          <Ionicons name="storefront" size={40} color={Colors.primary} />
        </View>
        <Text style={styles.businessName}>Your Business Name</Text>
        <Text style={styles.category}>Local Business</Text>
        <View style={styles.verified}>
          <Ionicons name="checkmark-circle" size={15} color={Colors.success} />
          <Text style={styles.verifiedText}>Verification pending</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>About Our Business</Text>
      <Text style={styles.description}>
        Introduce your business to the local community. Explain what you do,
        who you help, and why customers should choose your services.
      </Text>

      <Text style={styles.sectionTitle}>Services Offered</Text>

      <View style={styles.services}>
        {services.map((service) => (
          <View key={service} style={styles.service}>
            <Ionicons name="checkmark-circle-outline" size={17} color={Colors.primary} />
            <Text style={styles.serviceText}>{service}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Business Information</Text>

      <View style={styles.info}>
        <Ionicons name="location-outline" size={20} color={Colors.primary} />
        <Text style={styles.infoText}>Your City, State</Text>
      </View>

      <View style={styles.info}>
        <Ionicons name="time-outline" size={20} color={Colors.primary} />
        <Text style={styles.infoText}>Business hours not added</Text>
      </View>

      <View style={styles.info}>
        <Ionicons name="globe-outline" size={20} color={Colors.primary} />
        <Text style={styles.infoText}>Website not added</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/business/edit")}
      >
        <Text style={styles.buttonText}>Edit Business Profile</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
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
  cover: {
    backgroundColor: Colors.surface,
    padding: 25,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 25,
  },
  businessIcon: {
    width: 85,
    height: 85,
    borderRadius: 25,
    backgroundColor: Colors.primaryLight,
    justifyContent: "center",
    alignItems: "center",
  },
  businessName: {
    color: Colors.text,
    fontSize: 21,
    fontWeight: "800",
    marginTop: 15,
  },
  category: {
    color: Colors.secondaryText,
    fontSize: 12,
    marginTop: 5,
  },
  verified: {
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
    marginTop: 12,
  },
  verifiedText: {
    color: Colors.success,
    fontSize: 11,
    fontWeight: "600",
  },
  sectionTitle: {
    color: Colors.text,
    fontSize: 17,
    fontWeight: "800",
    marginTop: 28,
    marginBottom: 12,
  },
  description: {
    color: Colors.secondaryText,
    fontSize: 13,
    lineHeight: 21,
  },
  services: {
    gap: 12,
  },
  service: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  serviceText: {
    color: Colors.text,
    fontSize: 13,
  },
  info: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 17,
  },
  infoText: {
    color: Colors.secondaryText,
    fontSize: 13,
  },
  button: {
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 13,
    alignItems: "center",
    marginTop: 25,
  },
  buttonText: {
    color: "white",
    fontWeight: "800",
  },
});
