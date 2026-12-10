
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
import Colors from "../constants/Colors";
import PreviewBanner from "../components/PreviewBanner";

const reasons = [
  "Spam or misleading content",
  "Fraud or suspected scam",
  "Harassment or bullying",
  "Inappropriate content",
  "Fake business or identity",
  "Unsafe behavior",
  "Other",
];

export default function ReportScreen() {
  const [reason, setReason] = useState(reasons[0]);
  const [details, setDetails] = useState("");

  const submit = () => {
    if (!details.trim()) {
      Alert.alert("Additional details", "Please explain what happened.");
      return;
    }

    Alert.alert(
      "Report prepared",
      "Your report form is working. Secure report submission will be added later."
    );

    setDetails("");
  };

  return (
    <ScrollView style={styles.container}>
      <PreviewBanner />
      <Text style={styles.heading}>Report an Issue</Text>
      <Text style={styles.subtitle}>
        Help us keep LocalLink safe and welcoming.
      </Text>

      <Text style={styles.label}>Why are you reporting this?</Text>

      {reasons.map((item) => (
        <TouchableOpacity
          key={item}
          style={styles.reason}
          onPress={() => setReason(item)}
        >
          <Text style={styles.reasonText}>{item}</Text>
          <View style={[styles.radio, reason === item && styles.radioSelected]} />
        </TouchableOpacity>
      ))}

      <Text style={styles.label}>Tell us what happened</Text>

      <TextInput
        style={styles.input}
        placeholder="Please provide relevant details..."
        value={details}
        onChangeText={setDetails}
        multiline
        textAlignVertical="top"
      />

      <TouchableOpacity style={styles.button} onPress={submit}>
        <Text style={styles.buttonText}>Submit Report</Text>
      </TouchableOpacity>

      <Text style={styles.note}>
        Reports should be truthful and made in good faith. If someone is in
        immediate danger, contact local emergency services.
      </Text>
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
    color: Colors.secondaryText,
    fontSize: 13,
    marginTop: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: "800",
    color: Colors.text,
    marginTop: 27,
    marginBottom: 13,
  },
  reason: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  reasonText: {
    color: Colors.text,
    fontSize: 13,
  },
  radio: {
    width: 19,
    height: 19,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: Colors.secondaryText,
  },
  radioSelected: {
    borderWidth: 6,
    borderColor: Colors.primary,
  },
  input: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 15,
    minHeight: 130,
    color: Colors.text,
    fontSize: 13,
  },
  button: {
    backgroundColor: Colors.primary,
    padding: 17,
    borderRadius: 13,
    alignItems: "center",
    marginTop: 22,
  },
  buttonText: {
    color: "white",
    fontWeight: "800",
  },
  note: {
    fontSize: 11,
    color: Colors.secondaryText,
    lineHeight: 18,
    textAlign: "center",
    marginTop: 16,
  },
});
