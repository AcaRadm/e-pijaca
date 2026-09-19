import { useRouter } from "expo-router";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function UspesnaPorudzbinaScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>✓</Text>
      </View>

      <Text style={styles.title}>
        Porudžbina je poslata!
      </Text>

      <Text style={styles.description}>
        Prodavac će dobiti vašu porudžbinu i moći da je
        prihvati ili odbije.
      </Text>

      <Pressable
        style={styles.button}
        onPress={() =>
          router.replace("/kupac")
        }
      >
        <Text style={styles.buttonText}>
          Nazad na početnu
        </Text>
      </Pressable>

      <Pressable
        style={styles.ordersButton}
        onPress={() =>
          router.replace("/moje-porudzbine")
        }
      >
        <Text style={styles.ordersButtonText}>
          Moje porudžbine
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },

  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#e7f2df",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 25,
  },

  icon: {
    fontSize: 55,
    color: "#3D5A2A",
    fontWeight: "bold",
  },

  title: {
    fontSize: 27,
    fontWeight: "bold",
    textAlign: "center",
  },

  description: {
    fontSize: 15,
    color: "#777777",
    textAlign: "center",
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 35,
  },

  button: {
    width: "100%",
    backgroundColor: "#6FAF4F",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 17,
    fontWeight: "bold",
  },

  ordersButton: {
    width: "100%",
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 8,
  },

  ordersButtonText: {
    color: "#3D5A2A",
    fontSize: 16,
    fontWeight: "600",
  },
});