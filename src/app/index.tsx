import { useRouter } from "expo-router";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>LOGO</Text>

      <Text style={styles.title}>e-pijaca</Text>

      <Text style={styles.subtitle}>
        Sveže. Lokalno. Direktno.
      </Text>

      <Text style={styles.message}>
        Dobrodošli na e-pijacu!
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/uvod")}
      >
        <Text style={styles.buttonText}>Nastavi</Text>
      </TouchableOpacity>

      {/* Privremeno DEV dugme */}
      <TouchableOpacity
        style={styles.devButton}
        onPress={() => router.push("/kupac")}
      >
        <Text style={styles.devButtonText}>Kupac</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
  },

  logo: {
    fontSize: 40,
    fontWeight: "bold",
    marginBottom: 15,
  },

  title: {
    fontSize: 36,
    fontWeight: "bold",
  },

  subtitle: {
    fontSize: 18,
    marginTop: 10,
  },

  message: {
    fontSize: 16,
    marginTop: 30,
  },

  button: {
    marginTop: 40,
    backgroundColor: "#3D5A2A",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 14,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  // Privremeni prečac do Kupac Home ekrana
  devButton: {
    position: "absolute",
    right: 15,
    bottom: 15,
    backgroundColor: "#eeeeee",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },

  devButtonText: {
    fontSize: 12,
    color: "#555555",
    fontWeight: "bold",
  },
});