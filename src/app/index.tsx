import { useRouter } from "expo-router"; // Importujemo ruter
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter(); // inicijalizacija rutera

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

      {/* Dodato dugme za navigaciju */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/uvod")} // Navigacija na uvod stranicu
      >
        <Text style={styles.buttonText}>Nastavi</Text>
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
  
  // stilovi za dugme
  button: {
    marginTop: 40,
    backgroundColor: "#3D5A2A",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 14,
    elevation: 3, // Blaga senka za Android
    shadowColor: "#000", // Senka za iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});