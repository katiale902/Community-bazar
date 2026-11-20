
import { ScrollView, Text, StyleSheet } from "react-native";
import Colors from "../constants/Colors";

export default function PrivacyScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Privacy Policy</Text>
      <Text style={styles.updated}>Draft version 1.0</Text>

      <Text style={styles.section}>1. Information We Collect</Text>
      <Text style={styles.body}>
        LocalLink may collect account details, profile information,
        community requests, messages, and information users choose to provide.
      </Text>

      <Text style={styles.section}>2. Location Information</Text>
      <Text style={styles.body}>
        Location information may be used to show relevant nearby requests
        and local businesses. Location permissions will be optional where
        possible.
      </Text>

      <Text style={styles.section}>3. How Information Is Used</Text>
      <Text style={styles.body}>
        Information may be used to operate the platform, connect members,
        improve services, prevent abuse, and provide customer support.
      </Text>

      <Text style={styles.section}>4. Information Sharing</Text>
      <Text style={styles.body}>
        Profile details and content users choose to publish may be visible
        to other members. Private account information should not be publicly
        displayed.
      </Text>

      <Text style={styles.section}>5. Data Security</Text>
      <Text style={styles.body}>
        LocalLink will implement appropriate safeguards to protect user
        information. No online service can guarantee absolute security.
      </Text>

      <Text style={styles.section}>6. Your Choices</Text>
      <Text style={styles.body}>
        Users should be able to review and update account information,
        manage privacy preferences, and request account deletion.
      </Text>

      <Text style={styles.section}>7. Contact</Text>
      <Text style={styles.body}>
        Privacy contact details will be provided before public launch.
      </Text>

      <Text style={styles.notice}>
        IMPORTANT: This is placeholder draft text, not a final privacy policy.
        Actual data practices must be documented and legally reviewed before launch.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 22,
    paddingTop: 65,
  },
  heading: {
    fontSize: 27,
    fontWeight: "800",
    color: Colors.text,
  },
  updated: {
    color: Colors.secondaryText,
    fontSize: 11,
    marginTop: 7,
  },
  section: {
    fontSize: 16,
    fontWeight: "800",
    color: Colors.text,
    marginTop: 25,
    marginBottom: 8,
  },
  body: {
    fontSize: 13,
    color: Colors.secondaryText,
    lineHeight: 22,
  },
  notice: {
    fontSize: 11,
    color: Colors.primary,
    backgroundColor: Colors.primaryLight,
    padding: 14,
    borderRadius: 12,
    lineHeight: 18,
    marginTop: 30,
    marginBottom: 40,
  },
});
