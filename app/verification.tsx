
import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "../constants/Colors";
import PreviewBanner from "../components/PreviewBanner";

export default function VerificationScreen() {
  const [selected, setSelected] = useState("identity");

  const options = [
    {
      id: "identity",
      title: "Identity Verification",
      description: "Confirm your identity to build trust with the community.",
      icon: "person-circle-outline" as const,
    },
    {
      id: "phone",
      title: "Phone Verification",
      description: "Confirm that your phone number belongs to you.",
      icon: "call-outline" as const,
    },
    {
      id: "business",
      title: "Business Verification",
      description: "Submit information about your registered business.",
      icon: "business-outline" as const,
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <PreviewBanner />
      <Text style={styles.heading}>Get Verified</Text>
      <Text style={styles.subtitle}>
        Build trust and confidence in your LocalLink community.
      </Text>

      <View style={styles.banner}>
        <Ionicons name="shield-checkmark-outline" size={42} color={Colors.primary} />
        <Text style={styles.bannerTitle}>Your trust matters</Text>
        <Text style={styles.bannerText}>
          Verification helps other members feel more confident when connecting
          with you. Verification does not guarantee someone's conduct or safety.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Choose verification</Text>

      {options.map((option) => (
        <TouchableOpacity
          key={option.id}
          style={[
            styles.option,
            selected === option.id && styles.selected,
          ]}
          onPress={() => setSelected(option.id)}
        >
          <Ionicons name={option.icon} size={27} color={Colors.primary} />
          <View style={styles.optionContent}>
            <Text style={styles.optionTitle}>{option.title}</Text>
            <Text style={styles.optionDescription}>{option.description}</Text>
          </View>
          <Ionicons
            name={selected === option.id ? "radio-button-on" : "radio-button-off"}
            size={21}
            color={Colors.primary}
          />
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          Alert.alert(
            "Verification",
            "Verification submissions will be enabled when we connect a secure verification provider."
          )
        }
      >
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>

      <Text style={styles.note}>
        Do not upload identity documents to public GitHub files. Secure
        verification will be handled through a protected service later.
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
    fontSize: 28,
    fontWeight: "800",
    color: Colors.text,
  },
  subtitle: {
    color: Colors.secondaryText,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 7,
  },
  banner: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 18,
    padding: 22,
    alignItems: "center",
    marginTop: 25,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: Colors.text,
    marginTop: 12,
  },
  bannerText: {
    color: Colors.secondaryText,
    textAlign: "center",
    fontSize: 12,
    lineHeight: 19,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: Colors.text,
    marginTop: 28,
    marginBottom: 13,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
    marginBottom: 12,
  },
  selected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.text,
  },
  optionDescription: {
    fontSize: 11,
    color: Colors.secondaryText,
    lineHeight: 17,
    marginTop: 5,
  },
  button: {
    backgroundColor: Colors.primary,
    padding: 17,
    borderRadius: 13,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "white",
    fontWeight: "800",
  },
  note: {
    color: Colors.secondaryText,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 15,
    textAlign: "center",
  },
});
