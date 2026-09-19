import {
    PlayfairDisplay_700Bold,
    useFonts,
} from "@expo-google-fonts/playfair-display";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface PermissionItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  iconBg: string;
}

const PERMISSIONS: PermissionItem[] = [
  {
    id: "camera",
    icon: "📷",
    title: "Kamera",
    description: "Za slikanje tvojih proizvoda pri prodaji",
    iconBg: "#EBF2EB",
  },
  {
    id: "location",
    icon: "📍",
    title: "Lokacija",
    description:
      "Pokazujemo prodavce blizu tebe i automatski popunjavamo adresu dostave",
    iconBg: "#F9F3EB",
  },
  {
    id: "notifications",
    icon: "🔔",
    title: "Obaveštenja",
    description:
      "Kada neko naruči tvoj proizvod ili tvoja dostava krene na put",
    iconBg: "#EBF2F7",
  },
  {
    id: "gallery",
    icon: "🖼️",
    title: "Galerija slika",
    description:
      "Možeš dodati sliku iz galerije umesto da slikaš iznova",
    iconBg: "#EBF5F0",
  },
];

export default function DozvoleScreen() {
  const router = useRouter();

  // Početna stanja prekidača kao u wireframe-u (prva dva uključena, druga dva isključena)
  const [permissionsState, setPermissionsState] = useState<Record<string, boolean>>({
    camera: true,
    location: true,
    notifications: false,
    gallery: false,
  });

  const [fontsLoaded] = useFonts({
    PlayfairDisplay_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const togglePermission = (id: string) => {
    setPermissionsState((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleFinish = () => {
    // Završetak onboarding toka — preusmeravanje na glavnu stranicu aplikacije
    router.replace("/");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.icon}>🔐</Text>
          <Text style={styles.title}>
            Treba nam malo{"\n"}tvoje pomoći
          </Text>
          <Text style={styles.subtitle}>
            Ove dozvole pomažu aplikaciji{"\n"}da radi kako treba za tebe.
          </Text>
        </View>

        {/* Kartice sa dozvolama */}
        <View style={styles.listContainer}>
          {PERMISSIONS.map((item) => (
            <View key={item.id} style={styles.card}>
              <View style={[styles.iconBox, { backgroundColor: item.iconBg }]}>
                <Text style={styles.cardIcon}>{item.icon}</Text>
              </View>

              <View style={styles.textBox}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardDescription}>{item.description}</Text>
              </View>

              <Switch
                value={permissionsState[item.id]}
                onValueChange={() => togglePermission(item.id)}
                trackColor={{ false: "#BDC3C7", true: "#3D5A2A" }}
                thumbColor="#FFFFFF"
              />
            </View>
          ))}

          {/* Žuti info boks */}
          <View style={styles.annotationBox}>
            <Text style={styles.annIcon}>💡</Text>
            <Text style={styles.annText}>
              Možeš promeniti dozvole u bilo kom trenutku u Podešavanjima.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Donja akciona dugmad */}
      <View style={styles.bottomSection}>
        <TouchableOpacity style={styles.submitButton} onPress={handleFinish}>
          <Text style={styles.submitButtonText}>Gotovo — ulazim! 🎉</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.skipButton} onPress={handleFinish}>
          <Text style={styles.skipButtonText}>Podesi ovo kasnije</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 16,
  },
  header: {
    alignItems: "center",
    marginBottom: 24,
  },
  icon: {
    fontSize: 44,
    marginBottom: 12,
  },
  title: {
    fontFamily: "PlayfairDisplay_700Bold",
    fontSize: 28,
    color: "#2C1A0E",
    textAlign: "center",
    lineHeight: 34,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#6B4226",
    opacity: 0.7,
    textAlign: "center",
    lineHeight: 20,
  },
  listContainer: {
    gap: 12,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderWidth: 1.5,
    borderColor: "#EDE6D3",
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  cardIcon: {
    fontSize: 22,
  },
  textBox: {
    flex: 1,
    paddingRight: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#2C1A0E",
    marginBottom: 2,
  },
  cardDescription: {
    fontSize: 12,
    color: "#6B4226",
    opacity: 0.7,
    lineHeight: 16,
  },
  annotationBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF9E6",
    borderWidth: 1.5,
    borderColor: "#D4A843",
    borderRadius: 12,
    padding: 12,
    gap: 8,
    marginTop: 4,
  },
  annIcon: {
    fontSize: 16,
  },
  annText: {
    flex: 1,
    fontSize: 12,
    color: "#6B4226",
    lineHeight: 16,
    fontWeight: "600",
  },
  bottomSection: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    gap: 8,
  },
  submitButton: {
    backgroundColor: "#3D5A2A",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  skipButton: {
    alignItems: "center",
    paddingVertical: 8,
  },
  skipButtonText: {
    color: "#8AAF6A",
    fontSize: 14,
    fontWeight: "700",
    textDecorationLine: "underline",
  },
});