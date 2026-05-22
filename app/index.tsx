import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { router } from "expo-router";
import { useState } from "react";

export default function HomeScreen() {
  const [likes, setLikes] = useState<number>(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Le Petit Souk 🇲🇦
      </Text>

      <Text style={styles.subtitle}>
        Bienvenue dans notre restaurant traditionnel marocain
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/menu")}
      >
        <Text style={styles.buttonText}>
          Voir le Menu
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.likeButton}
        onPress={() => setLikes(likes + 1)}
      >
        <Text style={styles.buttonText}>
          ❤️ Likes : {likes}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8E7",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#8B4513",
    marginBottom: 20,
  },

  subtitle: {
    fontSize: 18,
    textAlign: "center",
    color: "#444",
    marginBottom: 40,
  },

  button: {
    backgroundColor: "#C19A6B",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginBottom: 20,
  },

  likeButton: {
    backgroundColor: "#A0522D",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});