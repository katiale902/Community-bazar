
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "../constants/Colors";

const rules = [
  {
    icon: "people-outline" as const,
    title: "Respect everyone",
    description:
      "Treat neighbors, customers, businesses, and other members with respect.",
  },
  {
    icon: "checkmark-circle-outline" as const,
    title: "Be honest",
    description:
      "Provide accurate information about your requests, services, identity, and pricing.",
  },
  {
    icon: "shield-checkmark-outline" as const,
    title: "Prioritize safety",
    description:
      "Use good judgment when meeting people. Protect your personal information.",
  },
  {
    icon: "ban-outline" as const,
    title: "No scams or spam",
    description:
      "Fraud, deceptive offers, impersonation, and spam are not permitted.",
  },
  {
    icon: "heart-outline" as const,
    title: "Support your community",
    description:
      "Help create a welcoming environment where neighbors and local businesses can connect.",
  },
  {
    icon: "alert-circle-outline" as const,
    title: "Report harmful behavior",
    description:
      "Report suspicious accounts, inappropriate content, and unsafe interactions.",
  },
];

export default function GuidelinesScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Community Guidelines</Text>
      <Text style={styles.subtitle}>
        A better local community starts with everyone.
      </Text>

      {rules.map((rule, index) => (
        <View key={index} style={styles.card}>
          <View style={styles.icon}>
            <Ionicons name={rule.icon} size={23} color={Colors.primary} />
          </View>
          <View style={styles.content}>
            <Text style={styles.title}>{rule.title}</Text>
            <Text style={styles.description}>{rule.description}</Text>
          </View>
        </View>
      ))}

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          LocalLink reserves the right to review reports and take appropriate
          action against accounts that violate community rules.
        </Text>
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
  },
  subtitle: {
    color: Colors.secondaryText,
    fontSize: 13,
    marginTop: 6,
    marginBottom: 20,
  },
  card: {
    flexDirection: "row",
    gap: 13,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  icon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: Colors.primaryLight,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    flex: 1,
  },
  title: {
    color: Colors.text,
    fontWeight: "800",
    fontSize: 14,
  },
  description: {
    color: Colors.secondaryText,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 6,
  },
  footer: {
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 13,
    marginTop: 25,
    marginBottom: 35,
  },
  footerText: {
    color: Colors.secondaryText,
    fontSize: 11,
    lineHeight: 18,
  },
});
