import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
} from "react-native";
import { useRouter } from "expo-router";

export default function KupacScreen() {
  const router = useRouter();
  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.content}>
          <Text style={styles.logo}>e-pijaca</Text>

          <Text style={styles.greeting}>Dobrodošao!</Text>
          <Text style={styles.title}>Šta tražiš danas?</Text>

          <Text style={styles.sectionTitle}>Kategorije</Text>

          <View style={styles.categories}>
            <Pressable style={styles.category}>
              <Text style={styles.categoryIcon}>🥬</Text>
              <Text style={styles.categoryText}>Povrće</Text>
            </Pressable>

            <Pressable style={styles.category}>
              <Text style={styles.categoryIcon}>🍎</Text>
              <Text style={styles.categoryText}>Voće</Text>
            </Pressable>

            <Pressable style={styles.category}>
              <Text style={styles.categoryIcon}>🥚</Text>
              <Text style={styles.categoryText}>Jaja</Text>
            </Pressable>
          </View>

          <Text style={styles.sectionTitle}>Preporučeno</Text>

          <View style={styles.products}>
            <Pressable style={styles.productCard}>
              <View style={styles.imagePlaceholder}>
                <Text style={styles.productEmoji}>🍅</Text>
              </View>

              <Text style={styles.productName}>Domaći paradajz</Text>
              <Text style={styles.seller}>Gazdinstvo Petrović</Text>
              <Text style={styles.price}>180 RSD/kg</Text>
            </Pressable>

            <Pressable style={styles.productCard}>
              <View style={styles.imagePlaceholder}>
                <Text style={styles.productEmoji}>🍏</Text>
              </View>

              <Text style={styles.productName}>Domaće jabuke</Text>
              <Text style={styles.seller}>Farma Jovanović</Text>
              <Text style={styles.price}>150 RSD/kg</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomNav}>
        <Pressable style={styles.navItem}>
          <Text style={styles.navIcon}>
            🏠
          </Text>

          <Text style={styles.activeNavText}>
            Početna
          </Text>
        </Pressable>

        <Pressable
          style={styles.navItem}
          onPress={() => router.push("/pretraga")}
        >
          <Text style={styles.navIcon}>🔍</Text>
          <Text style={styles.navText}>Pretraga</Text>
        </Pressable>

        <Pressable
          style={styles.navItem}
          onPress={() => router.push("/korpa")}
        >
          <Text style={styles.navIcon}>🛒</Text>
          <Text style={styles.navText}>Korpa</Text>
        </Pressable>

        <Pressable
          style={styles.navItem}
          onPress={() => router.push("/profil")}
        >
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navText}>Profil</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#ffffff",
  },

  container: {
    flex: 1,
  },

  scrollContent: {
    paddingBottom: 25,
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 60,
  },

  logo: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 30,
  },

  greeting: {
    fontSize: 18,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginTop: 5,
    marginBottom: 25,
  },

  search: {
    backgroundColor: "#f2f2f2",
    padding: 15,
    borderRadius: 12,
    fontSize: 16,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 30,
    marginBottom: 15,
  },

  categories: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  category: {
    width: "30%",
    backgroundColor: "#f2f2f2",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  categoryIcon: {
    fontSize: 30,
    marginBottom: 5,
  },

  categoryText: {
    fontSize: 14,
    fontWeight: "600",
  },

  products: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  productCard: {
    width: "48%",
    backgroundColor: "#f7f7f7",
    borderRadius: 12,
    padding: 10,
  },

  imagePlaceholder: {
    height: 120,
    backgroundColor: "#eeeeee",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  productEmoji: {
    fontSize: 50,
  },

  productName: {
    fontSize: 16,
    fontWeight: "bold",
  },

  seller: {
    fontSize: 12,
    marginTop: 5,
  },

  price: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 8,
  },

  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderTopColor: "#e5e5e5",
    paddingTop: 10,
    paddingBottom: 25,
  },

  navItem: {
    alignItems: "center",
    width: "25%",
  },

  navIcon: {
    fontSize: 22,
    marginBottom: 4,
  },

  navText: {
    fontSize: 12,
    color: "#777777",
  },

  activeNavText: {
    fontSize: 12,
    color: "#2e7d32",
    fontWeight: "bold",
  },
});