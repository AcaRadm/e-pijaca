import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function KupacScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.logo}>e-pijaca</Text>

        <Text style={styles.greeting}>Dobrodošao!</Text>

        <Text style={styles.title}>Šta tražiš danas?</Text>

        <TextInput
          style={styles.search}
          placeholder="Pretraži proizvode..."
        />

        <Text style={styles.sectionTitle}>Kategorije</Text>

        <View style={styles.categories}>
          <View style={styles.category}>
            <Text style={styles.categoryIcon}>🥬</Text>
            <Text>Povrće</Text>
          </View>

          <View style={styles.category}>
            <Text style={styles.categoryIcon}>🍎</Text>
            <Text>Voće</Text>
          </View>

          <View style={styles.category}>
            <Text style={styles.categoryIcon}>🥚</Text>
            <Text>Jaja</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Preporučeno</Text>

        <View style={styles.products}>
          <View style={styles.productCard}>
            <View style={styles.imagePlaceholder}>
              <Text style={styles.productEmoji}>🍅</Text>
            </View>

            <Text style={styles.productName}>
              Domaći paradajz
            </Text>

            <Text style={styles.seller}>
              Gazdinstvo Petrović
            </Text>

            <Text style={styles.price}>
              180 RSD/kg
            </Text>
          </View>

          <View style={styles.productCard}>
            <View style={styles.imagePlaceholder}>
              <Text style={styles.productEmoji}>🍏</Text>
            </View>

            <Text style={styles.productName}>
              Domaće jabuke
            </Text>

            <Text style={styles.seller}>
              Farma Jovanović
            </Text>

            <Text style={styles.price}>
              150 RSD/kg
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },

  content: {
    padding: 20,
    paddingTop: 60,
  },

  logo: {
    fontSize: 24,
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
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  categoryIcon: {
    fontSize: 30,
    marginBottom: 5,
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
});