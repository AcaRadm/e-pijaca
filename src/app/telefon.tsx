//dodata funkcionalnost da se klikne na dugme "Pošalji kod" i da se otvori nova stranica sa unosom koda samo kada je broj telefona validan i da je unet broj od 9 cifara za Srbiju, 10 za Nemačku, itd. (može da se koristi regex za validaciju broja)
// dodaj da li postoji vec broj telefona i ako da ne salje se sms

import {
  PlayfairDisplay_700Bold,
  useFonts,
} from "@expo-google-fonts/playfair-display";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Linking, // Import Linking for opening URLs
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { COUNTRIES, Country } from "../constants/countries";

export default function TelefonScreen() {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<Country>(COUNTRIES[0]);
  const [isPickerVisible, setIsPickerVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [fontsLoaded] = useFonts({
    PlayfairDisplay_700Bold,
  });

  const filteredCountries = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return COUNTRIES;

    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.code.includes(query)
    );
  }, [searchQuery]);

  if (!fontsLoaded) {
    return null;
  }

  const handleSelectCountry = (country: Country) => {
    setSelectedCountry(country);
    // Skrati već uneti broj ako je duži od limita nove države
    if (phoneNumber.length > country.maxLength) {
      setPhoneNumber(phoneNumber.slice(0, country.maxLength));
    }
    setIsPickerVisible(false);
    setSearchQuery("");
  };

  // Provera validnosti: tačan broj cifara i samo brojevi
  const isValidNumber =
    phoneNumber.length === selectedCountry.maxLength &&
    /^[0-9]+$/.test(phoneNumber);
  
  const handleSendCode = () => {
    if (!isValidNumber) {
      alert("Unesite validan broj telefona.");
      return;
    }
    
    const fullNumber = `${selectedCountry.code} ${phoneNumber}`;
    router.push({
      pathname: "/sms_kod",
      params: { phone: fullNumber },
    });
  };

  const openUrl = async (url: string) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      console.warn(`Ne može se otvoriti URL: ${url}`);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.content}>
          <Text style={styles.icon}>📱</Text>

          <Text style={styles.title}>Upiši broj telefona</Text>
          <Text style={styles.subtitle}>
            Poslaćemo ti kratku poruku sa kodom. Lozinka ti ne treba — samo telefon.
          </Text>

          {/* Polje sa dinamičkim limitom i placeholderom */}
          <View style={styles.inputContainer}>
            <TouchableOpacity
              style={styles.prefixBox}
              onPress={() => setIsPickerVisible(true)}
              activeOpacity={0.7}
            >
              <Text style={styles.flag}>{selectedCountry.flag}</Text>
              <Text style={styles.prefixText}>{selectedCountry.code}</Text>
              <Text style={styles.arrowDown}>▾</Text>
            </TouchableOpacity>

            <TextInput
              style={styles.input}
              placeholder={selectedCountry.placeholder}
              placeholderTextColor="#999"
              keyboardType="number-pad"
              value={phoneNumber}
              onChangeText={(text) => {
                // Dozvoljavamo unos samo cifara
                const cleaned = text.replace(/[^0-9]/g, "");
                setPhoneNumber(cleaned);
              }}
              maxLength={selectedCountry.maxLength}
            />
          </View>

          {/* Prikaz brojača unetih cifara */}
          <Text style={styles.counterText}>
            {phoneNumber.length} / {selectedCountry.maxLength} cifara
          </Text>

          {/* Info kartica */}
          <View style={styles.infoBox}>
            <Text style={styles.infoIcon}>⌨️</Text>
            <Text style={styles.infoText}>
              Otvara se <Text style={styles.boldText}>numerička tastatura</Text> — samo cifre, nema zabune
            </Text>
          </View>

          {/* Uslovi */}
          <View style={styles.termsBox}>
            <Text style={styles.termsText}>Nastavkom prihvataš</Text>
            <View style={styles.termsLinks}>
              <TouchableOpacity
                onPress={() => openUrl("https://www.youtube.com/@brawlhallasrbija1550")}
              >
                <Text style={styles.linkText}>Uslove korišćenja</Text>
              </TouchableOpacity>
              <Text style={styles.termsText}> i </Text>
              <TouchableOpacity
                onPress={() => openUrl("https://www.youtube.com/shorts/YVf7sqLd7qs")}
              >
                <Text style={styles.linkText}>Politiku privatnosti</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>         
        {/* Dugme na dnu — onemogućeno dok se ne unese tačan broj cifara */}
        <View style={styles.bottomSection}>
          <TouchableOpacity
            style={[
              styles.submitButton,
              !isValidNumber && styles.disabledButton,
            ]}
            onPress={handleSendCode}
            disabled={!isValidNumber}
            activeOpacity={0.8}
          >
            <Text style={styles.submitButtonText}>Pošalji kod 📨</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      {/* Modal za odabir države */}
      <Modal
        visible={isPickerVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => {
          setIsPickerVisible(false);
          setSearchQuery("");
        }}
      >
        <TouchableWithoutFeedback
          onPress={() => {
            setIsPickerVisible(false);
            setSearchQuery("");
          }}
        >
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>Izaberi državu</Text>

                <TextInput
                  style={styles.searchInput}
                  placeholder="Pretraži državu ili kod..."
                  placeholderTextColor="#999"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  autoCorrect={false}
                />

                <FlatList
                  data={filteredCountries}
                  keyExtractor={(item) => item.code + item.name}
                  keyboardShouldPersistTaps="handled"
                  initialNumToRender={15}
                  maxToRenderPerBatch={20}
                  windowSize={10}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={[
                        styles.countryOption,
                        selectedCountry.name === item.name && styles.selectedOption,
                      ]}
                      onPress={() => handleSelectCountry(item)}
                    >
                      <Text style={styles.countryFlag}>{item.flag}</Text>
                      <Text style={styles.countryName}>{item.name}</Text>
                      <Text style={styles.digitsHint}>({item.maxLength} cifara)</Text>
                      <Text style={styles.countryCode}>{item.code}</Text>
                    </TouchableOpacity>
                  )}
                  ListEmptyComponent={
                    <Text style={styles.emptyText}>Nema pronađenih država</Text>
                  }
                />
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 36,
  },
  icon: {
    fontSize: 44,
    marginBottom: 16,
  },
  title: {
    fontFamily: "PlayfairDisplay_700Bold",
    fontSize: 28,
    color: "#2C1A0E",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#6B4226",
    opacity: 0.7,
    lineHeight: 20,
    marginBottom: 24,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F4F6F7",
    borderWidth: 1.5,
    borderColor: "#EDE6D3",
    borderRadius: 14,
    overflow: "hidden",
    height: 56,
    marginBottom: 6,
  },
  prefixBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    borderRightWidth: 1.5,
    borderRightColor: "#EDE6D3",
    height: "100%",
    backgroundColor: "#FFFFFF",
  },
  flag: {
    fontSize: 16,
  },
  prefixText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#2C1A0E",
  },
  arrowDown: {
    fontSize: 12,
    color: "#6B4226",
    marginLeft: 2,
  },
  input: {
    flex: 1,
    fontSize: 18,
    fontWeight: "700",
    color: "#2C1A0E",
    paddingHorizontal: 16,
    letterSpacing: 1,
  },
  counterText: {
    fontSize: 12,
    color: "#999",
    alignSelf: "flex-end",
    marginBottom: 16,
  },
  infoBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(61, 90, 42, 0.06)",
    borderRadius: 12,
    padding: 12,
    gap: 10,
    marginBottom: 24,
  },
  infoIcon: {
    fontSize: 18,
  },
  infoText: {
    fontSize: 12,
    color: "#6B4226",
    flex: 1,
    lineHeight: 18,
  },
  boldText: {
    fontWeight: "700",
  },
  termsBox: {
    alignItems: "center",
    marginTop: "auto",
    marginBottom: 12,
  },
  termsText: {
    fontSize: 12,
    color: "#999",
  },
  termsLinks: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },
  linkText: {
    fontSize: 12,
    color: "#3D5A2A",
    fontWeight: "700",
    textDecorationLine: "underline",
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
  disabledButton: {
    backgroundColor: "#A8BBA2", // Prigušena zelena dok unos nije validan
    opacity: 0.6,
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: "75%",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#2C1A0E",
    marginBottom: 12,
  },
  searchInput: {
    backgroundColor: "#F4F6F7",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: "#2C1A0E",
    borderWidth: 1,
    borderColor: "#EDE6D3",
    marginBottom: 14,
  },
  countryOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  selectedOption: {
    backgroundColor: "rgba(61, 90, 42, 0.08)",
  },
  countryFlag: {
    fontSize: 20,
    marginRight: 12,
  },
  countryName: {
    flex: 1,
    fontSize: 15,
    color: "#2C1A0E",
    fontWeight: "600",
  },
  digitsHint: {
    fontSize: 12,
    color: "#999",
    marginRight: 10,
  },
  countryCode: {
    fontSize: 14,
    color: "#3D5A2A",
    fontWeight: "700",
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    paddingVertical: 20,
    fontSize: 14,
  },
});