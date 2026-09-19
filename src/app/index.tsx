import { useRouter } from "expo-router";
import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require("../../assets/images/slike/pozadina.jpg")}
      style={styles.container}
      resizeMode="cover"
    >
      <View style={styles.content}>
        {/* Logo */}
        <Image
          source={require("../../assets/images/slike/LogoTezga.png")}
          style={styles.logo}
        />

        {/* Naziv */}
        <Text style={styles.title}>e-pijaca</Text>

        {/* Slogan */}
        <Text style={styles.subtitle}>
          Sveže. Lokalno. Direktno.
        </Text>

        {/* Dobrodošlica */}
        <Text style={styles.message}>
          Dobrodošli na e-pijacu!
        </Text>

        {/* Nastavi */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/uvod")}
        >
          <Text style={styles.buttonText}>Nastavi</Text>
        </TouchableOpacity>
      </View>

      {/* Privremena DEV dugmenceta */}
      <TouchableOpacity
        style={styles.devButton}
        onPress={() => router.push("/kupac")}
      >
        <Text style={styles.devButtonText}>Kupac</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.sellerDevButton}
        onPress={() => router.push("/prodavac")}
      >
        <Text style={styles.devButtonText}>Prodavac</Text>
      </TouchableOpacity>

    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  logo: {
    width: 350,
    height: 350,
    resizeMode: "contain",
    alignSelf: "center",
    marginBottom: -30,
    transform: [{ translateX: 5 }],
  },

  title: {
    fontFamily: "PlayfairDisplay_700Bold",
    fontSize: 36,
    fontWeight: "700",
    color: "#FFFFFF",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 18,
    marginTop: 10,
    color: "#FFFFFF",
    textAlign: "center",
  },

  message: {
    fontSize: 16,
    marginTop: 30,
    color: "#FFFFFF",
    textAlign: "center",
  },

  button: {
    marginTop: 40,
    backgroundColor: "#6FAF4F",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 14,

    elevation: 3,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  devButton: {
    position: "absolute",
    right: 15,
    bottom: 15,
    backgroundColor: "#eeeeee",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },

  sellerDevButton: {
    position: "absolute",
    right: 90,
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