
import { ScrollView, Text, StyleSheet } from "react-native";
import Colors from "../constants/Colors";

export default function TermsScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Terms of Service</Text>
      <Text style={styles.updated}>Draft version 1.0</Text>

      <Text style={styles.section}>1. Using LocalLink</Text>
      <Text style={styles.body}>
        LocalLink is designed to help people and local businesses connect
        through community requests, offers, and services. By using the
        platform, you agree to use it responsibly and follow our guidelines.
      </Text>

      <Text style={styles.section}>2. User Responsibilities</Text>
      <Text style={styles.body}>
        Members must provide truthful information, respect other users,
        avoid fraudulent activity, and comply with applicable laws.
      </Text>

      <Text style={styles.section}>3. Transactions</Text>
      <Text style={styles.body}>
        Users are responsible for evaluating offers, agreeing on terms,
        and making informed decisions. LocalLink does not guarantee the
        quality or completion of services arranged between members.
      </Text>

      <Text style={styles.section}>4. Prohibited Activities</Text>
      <Text style={styles.body}>
        Fraud, harassment, impersonation, spam, illegal activity, and
        misuse of the platform are prohibited.
      </Text>

      <Text style={styles.section}>5. Account Restrictions</Text>
      <Text style={styles.body}>
        LocalLink may restrict or suspend accounts that violate platform
        rules, subject to applicable law and our enforcement procedures.
      </Text>

      <Text style={styles.section}>6. Contact</Text>
      <Text style={styles.body}>
        Contact information for LocalLink will be provided before public launch.
      </Text>

      <Text style={styles.notice}>
        IMPORTANT: This is placeholder draft text, not a legally reviewed
        agreement. It must be reviewed and completed before launch.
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
