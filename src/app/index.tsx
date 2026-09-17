import { StyleSheet, Text, View } from "react-native";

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
});