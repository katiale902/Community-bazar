
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Colors from "../../constants/Colors";
import { validateRequest, type RequestType } from "../../lib/requestValidation";
import { createRequest } from "../../lib/requests";

const categories = [
  "Home Services",
  "Repairs",
  "Pets",
  "Shopping",
  "Transportation",
  "Lessons",
  "Photography",
  "Other",
];

export default function PostScreen() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Home Services");
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");
  const [requestType, setRequestType] = useState<RequestType>("paid");
  const [publishing, setPublishing] = useState(false);
  const router = useRouter();

  const publishRequest = async () => {
    let request;
    try {
      request = validateRequest({ title, description, category, location, budget, requestType });
    } catch (err) {
      Alert.alert("Check your request", (err as Error).message);
      return;
    }

    setPublishing(true);
    try {
      await createRequest(request);
    } catch (err) {
      Alert.alert("Couldn't publish", (err as Error).message);
      setPublishing(false);
      return;
    }
    setPublishing(false);

    setTitle("");
    setDescription("");
    setLocation("");
    setBudget("");
    setRequestType("paid");
    router.navigate("/");
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Post a Request</Text>
      <Text style={styles.subtitle}>
        Tell your community what you need.
      </Text>

      <View style={styles.infoBox}>
        <Ionicons name="people-outline" size={23} color={Colors.primary} />
        <Text style={styles.infoText}>
          Your request can connect you with helpful people and local businesses.
        </Text>
      </View>

      <Text style={styles.label}>What do you need?</Text>
      <TextInput
        style={styles.input}
        placeholder="Example: Looking for a handyman"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Describe your request</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="Explain what you're looking for..."
        value={description}
        onChangeText={setDescription}
        multiline
        textAlignVertical="top"
      />

      <Text style={styles.label}>Choose a category</Text>
      <View style={styles.categories}>
        {categories.map((item) => (
          <TouchableOpacity
            key={item}
            onPress={() => setCategory(item)}
            style={[
              styles.category,
              category === item && styles.selectedCategory,
            ]}
          >
            <Text
              style={[
                styles.categoryText,
                category === item && styles.selectedCategoryText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Request type</Text>
      <View style={styles.typeRow}>
        {(["free", "paid", "recommendation"] as const).map((item) => (
          <TouchableOpacity
            key={item}
            onPress={() => setRequestType(item)}
            style={[
              styles.typeButton,
              requestType === item && styles.selectedCategory,
            ]}
          >
            <Text style={[
              styles.categoryText,
              requestType === item && styles.selectedCategoryText,
            ]}>
              {item[0].toUpperCase() + item.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Location</Text>
      <TextInput
        style={styles.input}
        placeholder="City or neighborhood"
        value={location}
        onChangeText={setLocation}
      />

      <Text style={styles.label}>Budget (optional)</Text>
      <TextInput
        style={styles.input}
        placeholder="Example: $50 or Flexible"
        value={budget}
        onChangeText={setBudget}
      />

      <TouchableOpacity style={styles.photoButton}>
        <Ionicons name="camera-outline" size={22} color={Colors.primary} />
        <Text style={styles.photoText}>Add Photos (Coming Soon)</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.publishButton, publishing && { opacity: 0.6 }]}
        onPress={publishRequest}
        disabled={publishing}
        accessibilityRole="button"
      >
        <Text style={styles.publishText}>{publishing ? "Publishing…" : "Publish Request"}</Text>
        <Ionicons name="arrow-forward" size={19} color="white" />
      </TouchableOpacity>

      <Text style={styles.disclaimer}>
        By publishing, you agree to follow our community guidelines.
      </Text>

      <View style={{ height: 40 }} />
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
  subtitle: {
    color: Colors.secondaryText,
    fontSize: 13,
    marginTop: 5,
  },
  infoBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 15,
    backgroundColor: Colors.primaryLight,
    borderRadius: 14,
    marginTop: 23,
    marginBottom: 10,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    color: Colors.text,
    lineHeight: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.text,
    marginTop: 20,
    marginBottom: 9,
  },
  input: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 15,
    fontSize: 14,
    color: Colors.text,
  },
  multiline: {
    minHeight: 115,
  },
  categories: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
  },
  category: {
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: Colors.surface,
  },
  selectedCategory: {
    backgroundColor: Colors.primary,
  },
  categoryText: {
    color: Colors.text,
    fontSize: 12,
    fontWeight: "600",
  },
  selectedCategoryText: {
    color: "white",
  },
  typeRow: {
    flexDirection: "row",
    gap: 8,
  },
  typeButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: Colors.surface,
  },
  photoButton: {
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: Colors.primary,
    borderRadius: 13,
    padding: 17,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    marginTop: 25,
  },
  photoText: {
    color: Colors.primary,
    fontWeight: "700",
    fontSize: 13,
  },
  publishButton: {
    backgroundColor: Colors.primary,
    padding: 17,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 22,
  },
  publishText: {
    color: "white",
    fontWeight: "800",
    fontSize: 15,
  },
  disclaimer: {
    color: Colors.secondaryText,
    fontSize: 10,
    textAlign: "center",
    marginTop: 15,
  },
});
