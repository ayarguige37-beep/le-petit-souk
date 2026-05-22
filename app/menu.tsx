import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";

import { router } from "expo-router";
import { useEffect } from "react";

export default function MenuScreen() {
  useEffect(() => {
    Alert.alert("Bienvenue", "Le menu est chargé !");
  }, []);

  const menu = [
    {
      id: "1",
      name: "Tajine Poulet au Citron",
      price: "55 MAD",
    },

    {
      id: "2",
      name: "Couscous Royal",
      price: "65 MAD",
    },

    {
      id: "3",
      name: "Harira avec Chebakia",
      price: "20 MAD",
    },

    {
      id: "4",
      name: "Pastilla au Pigeon",
      price: "45 MAD",
    },

    {
      id: "5",
      name: "Thé à la Menthe",
      price: "12 MAD",
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Menu du Jour 🍽️
      </Text>

      <FlatList
        data={menu}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.foodName}>
              {item.name}
            </Text>

            <Text style={styles.price}>
              {item.price}
            </Text>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/")}
      >
        <Text style={styles.buttonText}>
          Retour
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8E7",
    padding: 20,
    paddingTop: 60,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
    color: "#8B4513",
  },

  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
  },

  foodName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },

  price: {
    fontSize: 16,
    color: "#A0522D",
    marginTop: 8,
  },

  button: {
    backgroundColor: "#C19A6B",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});