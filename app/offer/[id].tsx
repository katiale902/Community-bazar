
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
import { useLocalSearchParams, useRouter } from "expo-router";
import Colors from "../../constants/Colors";
import PreviewBanner from "../../components/PreviewBanner";

export default function OfferScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const [message, setMessage] = useState("");
  const [price, setPrice] = useState("");
  const [availability, setAvailability] = useState("");

  const submitOffer = () => {
    if (!message.trim()) {
      Alert.alert("Missing information", "Please write a message.");
      return;
    }

    Alert.alert(
      "Offer ready!",
      "Your offer form works. Saving and sending offers will be connected later.",
      [{ text: "OK", onPress: () => router.back() }]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <PreviewBanner />
      <Text style={styles.heading}>Make an Offer</Text>
      <Text style={styles.subtitle}>
        Introduce yourself and explain how you can help.
      </Text>

      <View style={styles.requestCard}>
        <Text style={styles.label}>Responding to request</Text>
        <Text style={styles.requestTitle}>Request #{id}</Text>
      </View>

      <Text style={styles.label}>Your message</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="Hi! I'd love to help with your request..."
        multiline
        textAlignVertical="top"
        value={message}
        onChangeText={setMessage}
      />

      <Text style={styles.label}>Your price (optional)</Text>
      <TextInput
        style={styles.input}
        placeholder="Example: $45"
        value={price}
        onChangeText={setPrice}
        keyboardType="decimal-pad"
      />

      <Text style={styles.label}>Your availability</Text>
      <TextInput
        style={styles.input}
        placeholder="Example: Saturday morning"
        value={availability}
        onChangeText={setAvailability}
      />

      <View style={styles.tip}>
        <Text style={styles.tipText}>
          Tip: Be friendly, clear, and honest about your experience and pricing.
        </Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={submitOffer}>
        <Text style={styles.buttonText}>Submit Offer</Text>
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
    fontSize: 28,
    fontWeight: "800",
    color: Colors.text,
  },
  subtitle: {
    color: Colors.secondaryText,
    fontSize: 13,
    marginTop: 6,
    lineHeight: 20,
  },
  requestCard: {
    backgroundColor: Colors.primaryLight,
    padding: 17,
    borderRadius: 14,
    marginTop: 25,
  },
  label: {
    color: Colors.text,
    fontWeight: "700",
    fontSize: 13,
    marginTop: 22,
    marginBottom: 10,
  },
  requestTitle: {
    color: Colors.primary,
    fontWeight: "800",
    fontSize: 16,
    marginTop: 5,
  },
  input: {
    backgroundColor: Colors.surface,
    padding: 15,
    borderRadius: 12,
    fontSize: 14,
    color: Colors.text,
  },
  multiline: {
    height: 140,
  },
  tip: {
    backgroundColor: Colors.surface,
    padding: 15,
    borderRadius: 12,
    marginTop: 22,
  },
  tipText: {
    color: Colors.secondaryText,
    fontSize: 12,
    lineHeight: 19,
  },
  button: {
    backgroundColor: Colors.primary,
    padding: 17,
    borderRadius: 13,
    alignItems: "center",
    marginTop: 25,
  },
  buttonText: {
    color: "white",
    fontWeight: "800",
    fontSize: 15,
  },
});
