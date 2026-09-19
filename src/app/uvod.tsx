import { useRouter } from "expo-router"; // hook za navigaciju između ekrana
import { useState } from "react"; // prati koji je slajd trenutno aktivan
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context"; // obezbeđuje da sadržaj ne bude preklopljen sa status barom ili notch-om na uređaju

// 1. Import fonta i hook-a
import {
  PlayfairDisplay_700Bold,
  useFonts,
} from "@expo-google-fonts/playfair-display";

// opisuje strukturu jednog slajda u uvodnom vodiču
export interface IntroSlide {
  id: number;
  icon: string;
  badgeText?: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  description: string;
  heroBg?: string;
}

// niz od 3 objekta koji predstavljaju slajdove u uvodnom vodiču
const DEFAULT_SLIDES: IntroSlide[] = [
  {
    id: 1,
    icon: "🌱",
    badgeText: "100% Domaće",
    titlePrefix: "Sveže sa ",
    titleHighlight: "njive",
    titleSuffix: ",\npravo do tvog stola",
    description:
      "Sezonsko voće, povrće, sir i med pripremljeni sa pažnjom. Bez dugog stajanja po magacinima.",
    heroBg: "#2f4d1e",
  },
  {
    id: 2,
    icon: "🌽",
    badgeText: "Bez posrednika",
    titlePrefix: "Kupi od ",
    titleHighlight: "komšije",
    titleSuffix: ",\nne od magacina",
    description:
      "Poveži se direktno sa malim poljoprivrednicima i domaćim prerađivačima u tvojoj okolini. Bez posrednika.",
    heroBg: "#3D5A2A",
  },
  {
    id: 3,
    icon: "🧺",
    badgeText: "Poštena pijaca",
    titlePrefix: "Znaš šta ",
    titleHighlight: "jedeš",
    titleSuffix: ",\nčuvaš domaće selo",
    description:
      "Transparentno poreklo svakog zalogaja. Podrži lokalne domaćine uz poštene cene i brzu dostavu do tvojih vrata.",
    heroBg: "#4b662d",
  },
];

// Glavna funkcija ekrana uvoda
export default function UvodScreen() {
  const router = useRouter(); 
  const [currentIndex, setCurrentIndex] = useState(0); // prati koji je slajd trenutno aktivan

  // 2. Učitavanje fonta
  const [fontsLoaded] = useFonts({
    PlayfairDisplay_700Bold,
  });

  // Dok se font ne preuzme/uprti, sprečavamo renderovanje
  if (!fontsLoaded) {
    return null;
  }

  const currentSlide = DEFAULT_SLIDES[currentIndex];

  const handleNext = () => {
    if (currentIndex < DEFAULT_SLIDES.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      router.replace("/telefon"); // vodi na ekran telefona kada se završi uvod
    }
  };

  const handleSkip = () => {
    router.replace("/telefon"); // vodi na ekran telefona kada se preskoči uvod
  };

  return (
    <SafeAreaView style={styles.container} edges={["bottom", "left", "right"]}>
      <View
        style={[
          styles.heroSection,
          { backgroundColor: currentSlide.heroBg || "#3D5A2A" },
        ]}
      >
        <Text style={styles.heroIcon}>{currentSlide.icon}</Text>
        <View style={styles.heroCurve} />
      </View>

      <View style={styles.contentSection}>
        {currentSlide.badgeText ? (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{currentSlide.badgeText}</Text>
          </View>
        ) : null}

        <Text style={styles.title}>
          {currentSlide.titlePrefix}
          <Text style={styles.titleHighlight}>
            {currentSlide.titleHighlight}
          </Text>
          {currentSlide.titleSuffix}
        </Text>

        <Text style={styles.description}>{currentSlide.description}</Text>

        <View style={styles.dotsRow}>
          {DEFAULT_SLIDES.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                currentIndex === index ? styles.activeDot : null,
              ]}
            />
          ))}
        </View>
      </View>

      <View style={styles.bottomSection}>
        <TouchableOpacity style={styles.primaryButton} onPress={handleNext}>
          <Text style={styles.primaryButtonText}>
            {currentIndex === DEFAULT_SLIDES.length - 1
              ? "Završi ✓"
              : "Dalje →"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
          <Text style={styles.skipButtonText}>Preskoči uvod</Text>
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
  heroSection: {
    height: 240,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  heroCurve: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 36,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  },
  heroIcon: {
    fontSize: 72,
    marginBottom: 16,
  },
  contentSection: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
    alignItems: "flex-start",
  },
  badge: {
    backgroundColor: "#F7F0E2",
    borderColor: "#D4A843",
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 14,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#6B4226",
    textTransform: "uppercase",
  },
  title: {
    fontFamily: "PlayfairDisplay_700Bold", // <-- Tačan naziv učitanog fonta
    fontSize: 28,
    color: "#2C1A0E",
    lineHeight: 36,
    marginBottom: 12,
  },
  titleHighlight: {
    fontFamily: "PlayfairDisplay_700Bold", // Obezbeđuje da ugnježdeni tekst zadrži isti font
    color: "#3D5A2A",
  },
  description: {
    fontSize: 15,
    color: "#6B4226",
    opacity: 0.8,
    lineHeight: 22,
  },
  dotsRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: "auto",
    marginBottom: 16,
    alignSelf: "center",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#DDD",
  },
  activeDot: {
    width: 22,
    backgroundColor: "#D4A843",
  },
  bottomSection: {
    paddingHorizontal: 24,
    paddingBottom: 28,
    gap: 12,
  },
  primaryButton: {
    backgroundColor: "#3D5A2A",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  skipButton: {
    alignItems: "center",
    paddingVertical: 6,
  },
  skipButtonText: {
    color: "#8AAF6A",
    fontSize: 14,
    fontWeight: "700",
    textDecorationLine: "underline",
  },
});