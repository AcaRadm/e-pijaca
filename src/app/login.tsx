import {
    PlayfairDisplay_700Bold,
    useFonts,
} from "@expo-google-fonts/playfair-display";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AuthScreen() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [fontsLoaded] = useFonts({
    PlayfairDisplay_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const handleSubmit = () => {
    // Ovde se poziva auth API logika (Firebase, Supabase, backend)
    // Nakon uspešne prijave/registracije korisnik prelazi na početni ekran:
    router.replace("/");
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Prebacivanje: Prijava / Registracija */}
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[styles.tab, isLogin && styles.activeTab]}
              onPress={() => setIsLogin(true)}
              activeOpacity={0.8}
            >
              <Text style={[styles.tabText, isLogin && styles.activeTabText]}>
                Prijava
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.tab, !isLogin && styles.activeTab]}
              onPress={() => setIsLogin(false)}
              activeOpacity={0.8}
            >
              <Text style={[styles.tabText, !isLogin && styles.activeTabText]}>
                Registracija
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.header}>
            <Text style={styles.icon}>🔑</Text>
            <Text style={styles.title}>
              {isLogin ? "Dobrodošli nazad" : "Kreiraj nalog"}
            </Text>
            <Text style={styles.subtitle}>
              {isLogin
                ? "Prijavi se na svoj profil i nastavi gde si stao"
                : "Unesi svoje podatke kako bi mogao da kupuješ i prodaješ"}
            </Text>
          </View>

          {/* Forma */}
          <View style={styles.form}>
            {/* Email polje */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Email adresa</Text>
              <TextInput
                style={styles.input}
                placeholder="primer@email.com"
                placeholderTextColor="#A5A5A5"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                value={email}
                onChangeText={setEmail}
              />
            </View>

            {/* Lozinka polje */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Lozinka</Text>
              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder="Unesi lozinku"
                  placeholderTextColor="#A5A5A5"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity
                  style={styles.eyeBtn}
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <Text style={styles.eyeIcon}>
                    {showPassword ? "👁️" : "🫣"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Potvrda lozinke samo za registraciju */}
            {!isLogin && (
              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Potvrdi lozinku</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Ponovo unesi lozinku"
                  placeholderTextColor="#A5A5A5"
                  secureTextEntry={!showPassword}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                />
              </View>
            )}

            {isLogin && (
              <TouchableOpacity style={styles.forgotPassBtn}>
                <Text style={styles.forgotPassText}>Zaboravio/la si lozinku?</Text>
              </TouchableOpacity>
            )}
          </View>
        </ScrollView>

        {/* Donja akciona dugmad */}
        <View style={styles.bottomSection}>
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>
              {isLogin ? "Prijavi se" : "Registruj se"}
            </Text>
          </TouchableOpacity>

          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>
              {isLogin ? "Nemaš otvoren nalog?" : "Već imaš nalog?"}
            </Text>
            <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
              <Text style={styles.toggleLink}>
                {isLogin ? " Registruj se" : " Prijavi se"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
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
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 20,
  },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: "#F4F6F7",
    borderRadius: 14,
    padding: 4,
    marginBottom: 28,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 10,
  },
  activeTab: {
    backgroundColor: "#FFFFFF",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  tabText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#6B4226",
    opacity: 0.7,
  },
  activeTabText: {
    color: "#3D5A2A",
    opacity: 1,
  },
  header: {
    alignItems: "center",
    marginBottom: 28,
  },
  icon: {
    fontSize: 42,
    marginBottom: 10,
  },
  title: {
    fontFamily: "PlayfairDisplay_700Bold",
    fontSize: 28,
    color: "#2C1A0E",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#6B4226",
    opacity: 0.7,
    textAlign: "center",
    lineHeight: 20,
    paddingHorizontal: 12,
  },
  form: {
    gap: 16,
  },
  fieldGroup: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#2C1A0E",
    letterSpacing: 0.3,
  },
  input: {
    backgroundColor: "#F4F6F7",
    borderWidth: 1.5,
    borderColor: "#EDE6D3",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: "#2C1A0E",
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F4F6F7",
    borderWidth: 1.5,
    borderColor: "#EDE6D3",
    borderRadius: 14,
    overflow: "hidden",
  },
  passwordInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: "#2C1A0E",
  },
  eyeBtn: {
    paddingHorizontal: 14,
    justifyContent: "center",
  },
  eyeIcon: {
    fontSize: 18,
  },
  forgotPassBtn: {
    alignSelf: "flex-end",
    paddingVertical: 4,
  },
  forgotPassText: {
    fontSize: 13,
    color: "#8AAF6A",
    fontWeight: "700",
  },
  bottomSection: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    gap: 12,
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
  toggleRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  toggleLabel: {
    fontSize: 13,
    color: "#6B4226",
    opacity: 0.8,
  },
  toggleLink: {
    fontSize: 13,
    color: "#3D5A2A",
    fontWeight: "800",
    textDecorationLine: "underline",
  },
});