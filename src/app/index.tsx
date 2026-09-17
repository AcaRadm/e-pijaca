import { StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";

export default function HomeScreen() {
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

      <Link href="/kupac" style={styles.button}>
        Otvori Kupac Home
      </Link>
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
  marginTop: 30,
  backgroundColor: "#2e7d32",
  paddingVertical: 15,
  paddingHorizontal: 30,
  borderRadius: 10,
  color: "#ffffff",
  fontSize: 16,
  fontWeight: "bold",
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
});