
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
import { Ionicons } from "@expo/vector-icons";
import Colors from "../../constants/Colors";
import PreviewBanner from "../../components/PreviewBanner";

export default function ReviewsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const submit = () => {
    if (!comment.trim()) {
      Alert.alert("Write a review", "Please add some feedback.");
      return;
    }

    Alert.alert(
      "Review prepared",
      "Your review form is working. Publishing will be enabled after backend integration.",
      [{ text: "OK", onPress: () => router.back() }]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <PreviewBanner />
      <Text style={styles.heading}>Leave a Review</Text>
      <Text style={styles.subtitle}>
        Share your experience with the LocalLink community.
      </Text>

      <View style={styles.card}>
        <Text style={styles.person}>Community Member</Text>
        <Text style={styles.id}>Review reference: {id}</Text>

        <Text style={styles.label}>How was your experience?</Text>

        <View style={styles.stars}>
          {[1, 2, 3, 4, 5].map((star) => (
            <TouchableOpacity
              key={star}
              onPress={() => setRating(star)}
            >
              <Ionicons
                name={star <= rating ? "star" : "star-outline"}
                size={36}
                color="#F3B63F"
              />
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.ratingText}>{rating} out of 5 stars</Text>

        <Text style={styles.label}>Your review</Text>

        <TextInput
          style={styles.input}
          placeholder="Describe your experience..."
          value={comment}
          onChangeText={setComment}
          multiline
          textAlignVertical="top"
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={submit}>
        <Text style={styles.buttonText}>Submit Review</Text>
      </TouchableOpacity>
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
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 17,
    padding: 20,
    marginTop: 25,
  },
  person: {
    color: Colors.text,
    fontWeight: "800",
    fontSize: 17,
  },
  id: {
    color: Colors.secondaryText,
    fontSize: 11,
    marginTop: 5,
  },
  label: {
    color: Colors.text,
    fontSize: 13,
    fontWeight: "700",
    marginTop: 25,
    marginBottom: 12,
  },
  stars: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 9,
  },
  ratingText: {
    textAlign: "center",
    color: Colors.secondaryText,
    fontSize: 12,
    marginTop: 10,
  },
  input: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    minHeight: 130,
    padding: 15,
    fontSize: 13,
    color: Colors.text,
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
});
