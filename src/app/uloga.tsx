import {
    PlayfairDisplay_700Bold,
    useFonts,
} from "@expo-google-fonts/playfair-display";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type RoleType = "kupac" | "prodavac" | "oboje";

interface RoleOption {
  id: RoleType;
  icon: string;
  title: string;
  description: string;
  activeColor: string;
  activeBg: string;
}

const ROLES: RoleOption[] = [
  {
    id: "kupac",
    icon: "🛒",
    title: "Kupac",
    description: "Tražim sveže domaće proizvode i naručujem dostavu",
    activeColor: "#3D5A2A",
    activeBg: "rgba(61, 90, 42, 0.05)",
  },
  {
    id: "prodavac",
    icon: "🌾",
    title: "Prodavac",
    description: "Prodajem ono što uzgajam ili prerađujem na svojoj njivi",
    activeColor: "#3D5A2A",
    activeBg: "rgba(61, 90, 42, 0.05)",
  },
  {
    id: "oboje",
    icon: "🔄",
    title: "I jedno i drugo",
    description: "Kupujem od komšija i prodajem svoja",
    activeColor: "#D4A843",
    activeBg: "rgba(212, 168, 67, 0.08)",
  },
];

export default function UlogaScreen() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<RoleType>("prodavac");

  const [fontsLoaded] = useFonts({
    PlayfairDisplay_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const handleContinue = () => {
    // router.push("/dozvole"); // Sledeći i poslednji korak u nizu: 6. Dozvole
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} bounces={false}>
        <View style={styles.header}>
          <Text style={styles.icon}>🙋</Text>
          <Text style={styles.title}>Ko si ti{"\n"}na e-pijaci?</Text>
          <Text style={styles.subtitle}>
            Možeš biti i jedno i drugo —{"\n"}promeniš kada god hoćeš.
          </Text>
        </View>

        {/* Kartice sa ulogama */}
        <View style={styles.cardsContainer}>
          {ROLES.map((role) => {
            const isSelected = selectedRole === role.id;

            return (
              <TouchableOpacity
                key={role.id}
                activeOpacity={0.85}
                style={[
                  styles.roleCard,
                  isSelected && {
                    borderColor: role.activeColor,
                    backgroundColor: role.activeBg,
                  },
                ]}
                onPress={() => setSelectedRole(role.id)}
              >
                <Text style={styles.roleIcon}>{role.icon}</Text>

                <View style={styles.roleTextContainer}>
                  <Text style={styles.roleTitle}>{role.title}</Text>
                  <Text style={styles.roleDescription}>{role.description}</Text>
                </View>

                <View
                  style={[
                    styles.radioCircle,
                    isSelected && {
                      backgroundColor: role.activeColor,
                      borderColor: role.activeColor,
                    },
                  ]}
                >
                  {isSelected && <Text style={styles.checkIcon}>✓</Text>}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Dugme na dnu ekrana */}
      <View style={styles.bottomSection}>
        <TouchableOpacity style={styles.submitButton} onPress={handleContinue}>
          <Text style={styles.submitButtonText}>Nastavi →</Text>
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
    paddingTop: 36,
    paddingBottom: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 28,
  },
  icon: {
    fontSize: 44,
    marginBottom: 14,
  },
  title: {
    fontFamily: "PlayfairDisplay_700Bold",
    fontSize: 28,
    color: "#2C1A0E",
    textAlign: "center",
    lineHeight: 34,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: "#6B4226",
    opacity: 0.7,
    textAlign: "center",
    lineHeight: 20,
  },
  cardsContainer: {
    gap: 14,
  },
  roleCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderWidth: 2,
    borderColor: "#EDE6D3",
    borderRadius: 18,
    backgroundColor: "#F9F9F9",
  },
  roleIcon: {
    fontSize: 34,
    marginRight: 14,
  },
  roleTextContainer: {
    flex: 1,
    paddingRight: 10,
  },
  roleTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#2C1A0E",
    marginBottom: 4,
  },
  roleDescription: {
    fontSize: 12,
    color: "#6B4226",
    opacity: 0.75,
    lineHeight: 17,
  },
  radioCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: "#D3CBB8",
    justifyContent: "center",
    alignItems: "center",
  },
  checkIcon: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
  bottomSection: {
    paddingHorizontal: 24,
    paddingBottom: 28,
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
});