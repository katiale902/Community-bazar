
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import Colors from "../../constants/Colors";
import PreviewBanner from "../../components/PreviewBanner";

export default function EditBusinessScreen() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [website, setWebsite] = useState("");

  const save = () => {
    if (!name.trim()) {
      Alert.alert("Business name required");
      return;
    }

    Alert.alert(
      "Profile ready",
      "Your business profile form is working. Permanent saving will be added later.",
      [{ text: "OK", onPress: () => router.back() }]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <PreviewBanner />
      <Text style={styles.heading}>Edit Business</Text>
      <Text style={styles.subtitle}>Tell your community about your business.</Text>

      <Text style={styles.label}>Business Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter business name"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>About Your Business</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="Describe your services..."
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={styles.label}>Business Location</Text>
      <TextInput
        style={styles.input}
        placeholder="City and state"
        value={location}
        onChangeText={setLocation}
      />

      <Text style={styles.label}>Website</Text>
      <TextInput
        style={styles.input}
        placeholder="https://yourwebsite.com"
        value={website}
        onChangeText={setWebsite}
        autoCapitalize="none"
        keyboardType="url"
      />

      <TouchableOpacity style={styles.button} onPress={save}>
        <Text style={styles.buttonText}>Save Business Profile</Text>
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
  heading: {
    fontSize: 27,
    fontWeight: "800",
    color: Colors.text,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.secondaryText,
    marginTop: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.text,
    marginTop: 23,
    marginBottom: 9,
  },
  input: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 15,
    color: Colors.text,
    fontSize: 14,
  },
  multiline: {
    minHeight: 120,
    textAlignVertical: "top",
  },
  button: {
    backgroundColor: Colors.primary,
    padding: 17,
    borderRadius: 13,
    alignItems: "center",
    marginTop: 30,
  },
  buttonText: {
    color: "white",
    fontWeight: "800",
  },
});
