import {
  PlayfairDisplay_700Bold,
  useFonts,
} from "@expo-google-fonts/playfair-display";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Funkcija koja formatira uneti broj u lep raspored sa razmacima
function formatEnteredPhone(rawPhone?: string): string {
  if (!rawPhone || !rawPhone.trim()) {
    return "+381 60 123 4567"; // Podrazumevano samo ako uopšte nije unet broj
  }

  const parts = rawPhone.trim().split(" ");
  const dialCode = parts[0]; // npr. +381
  const digits = parts.slice(1).join("").replace(/[^0-9]/g, ""); // uneti broj

  if (!digits) return dialCode;

  // Grupisanje cifara: npr. 60 123 4567
  let formattedDigits = digits;
  if (digits.length <= 2) {
    formattedDigits = digits;
  } else if (digits.length <= 5) {
    formattedDigits = `${digits.slice(0, 2)} ${digits.slice(2)}`;
  } else if (digits.length <= 8) {
    formattedDigits = `${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5)}`;
  } else {
    formattedDigits = `${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5, 9)} ${digits.slice(9)}`.trim();
  }

  return `${dialCode} ${formattedDigits}`;
}

export default function SmsKodScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ phone?: string }>();
  // Formatiramo tačno taj uneti broj
  const displayedPhone = useMemo(() => {
    return formatEnteredPhone(params.phone);
  }, [params.phone]);

  const [code, setCode] = useState(["", "", "", ""]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null); // Stanje za poruku o grešci
  const inputs = useRef<Array<TextInput | null>>([]);

  // Logika za timer
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    if (timer > 0) {
      const intervalId = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
      }, 1000);
      return () => clearInterval(intervalId);
    }
  }, [timer]);

  const handleResend = () => {
    if (timer > 0) return;

    // TODO: pozovi backend endpoint za ponovo slanje sms-a
    console.log("Ponovo slanje koda na broj:", displayedPhone);

    setTimer(30); // Resetuj timer na 30 sekundi
    setCode(["", "", "", ""]); // Resetuj kod
    inputs.current[0]?.focus(); // Fokusiraj prvo polje
  };

  const [fontsLoaded] = useFonts({
    PlayfairDisplay_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const handleCodeChange = (text: string, index: number) => {
    if (errorMessage) setErrorMessage(null); // Brise gresku cim korisnik pocne ponovo da kuca
    // Ako operativni sistem automatski nalepi ceo kod (npr. iz SMS-a)
    if (text.length > 1) {
      // Uzimamo samo prve 4 cifre, u slučaju da stigne duži string
      const pastedCode = text.replace(/[^0-9]/g, "").slice(0, 4).split("");

      const newCode = ["", "", "", ""];
      pastedCode.forEach((digit, i) => {
        newCode[i] = digit;
      });

      setCode(newCode);

      // Pomeramo fokus na poslednje polje
      const lastFilledIndex = pastedCode.length - 1;
      if (lastFilledIndex >= 0 && lastFilledIndex < 4) {
          inputs.current[lastFilledIndex]?.focus();
      }
      return;
    }

    // Standardan ručni unos jedne po jedne cifre
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    // Ako je upisana cifra, automatski fokusiraj sledeće polje
    if (text && index < 3) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    // Ako se briše prazno polje, vrati fokus na prethodno
    if (e.nativeEvent.key === "Backspace" && !code[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const fullCode = code.join("");
  const isCodeComplete = fullCode.length === 4;

  const handleConfirm = () => {
    if (!isCodeComplete) {
      setErrorMessage("Molimo unesite 4-cifreni kod.");
      return;
    }

    // Primer verifikacije koda (u stvarnoj aplikaciji bi se ovo slalo na backend)
    if (fullCode !== "1234") {
      setErrorMessage("Uneli ste pogrešan kod. Pokušajte ponovo.");
      return;
    }

    router.push("/uloga"); // <-- Prebacuje na ekran 'Ko si ti na e-pijaci?'
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.content}>
          <Text style={styles.icon}>🔢</Text>

          <Text style={styles.title}>Unesi kod</Text>
          <Text style={styles.subtitle}>
            Poslali smo ti 4-cifreni kod na{"\n"}
            <Text style={styles.phoneText}>{displayedPhone}</Text>
          </Text>

          {/* 4 kućice za unos koda */}
          <View style={styles.codeContainer}>
            {code.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => {
                  inputs.current[index] = ref;
                }}
                style={[
                  styles.codeBox,
                  digit ? styles.codeBoxFilled : null,
                  errorMessage ? styles.codeBoxError : null // Crveni okvir pri gresci
                ]}
                keyboardType="number-pad"
                maxLength={4} // Povecano na 4 da bi OS mogao da nalepi ceo kod
                value={digit}
                onChangeText={(text) => handleCodeChange(text, index)}
                onKeyPress={(e) => handleKeyPress(e, index)}
                textAlign="center"

                // Za automatsko citanje SMS-a
                textContentType="oneTimeCode" // za iOS
                autoComplete="sms-otp" // za Android
              />
            ))}
          </View>

          {/* Prikaz poruke o grešci ako postoji */}
          {errorMessage && (
            <Text style={styles.errorText}>{errorMessage}</Text>
          )}

          {/* Kartica: Automatsko čitanje SMS-a */}
          <View style={styles.infoBox}>
            <Text style={styles.infoIcon}>✨</Text>
            <Text style={styles.infoText}>
              <Text style={styles.boldText}>Automatsko čitanje SMS-a</Text> — aplikacija sama unosi kod bez kucanja
            </Text>
          </View>

          {/* Ponovno slanje poruke */}
          <View style={styles.resendBox}>
            <Text style={styles.resendLabel}>Nisi dobio/la poruku?</Text>
            <View style={styles.resendRow}>
              {timer > 0 ? (
                <Text style={styles.timerText}>Ponovo slanje moguće za {timer}s</Text>
              ) : (
                <TouchableOpacity onPress={handleResend}>
                  <Text style={styles.resendLink}>Pošalji ponovo</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>

        {/* Dugmad na dnu */}
        <View style={styles.bottomSection}>
          <TouchableOpacity 
            style={[
              styles.confirmButton,
              !isCodeComplete && styles.confirmButtonDisabled // Onemogućeno dok nisu unete sve cifre
            ]} 
            onPress={handleConfirm}
            disabled={!isCodeComplete} // Blokira klik
          >
            <Text style={styles.confirmButtonText}>Potvrdi ✓</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>← Izmeni broj</Text>
          </TouchableOpacity>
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
    marginBottom: 28,
  },
  phoneText: {
    fontWeight: "700",
    color: "#2C1A0E",
    opacity: 1,
  },
  codeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  codeBox: {
    width: 60,
    height: 68,
    borderWidth: 2,
    borderColor: "#EDE6D3",
    borderRadius: 14,
    backgroundColor: "#F4F6F7",
    fontSize: 24,
    fontWeight: "800",
    color: "#2C1A0E",
  },
  codeBoxFilled: {
    borderColor: "#3D5A2A",
    backgroundColor: "rgba(61, 90, 42, 0.05)",
  },
  codeBoxError: {
    borderColor: "#C0392B",
    backgroundColor: "rgba(192, 57, 43, 0.05)",
  },
  errorText: {
    color: "#C0392B",
    fontSize: 13,
    fontWeight: "700",
    textAlign: "center",
    marginTop: -14,
    marginBottom: 20,
  },
  infoBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(61, 90, 42, 0.06)",
    borderRadius: 12,
    padding: 14,
    gap: 10,
    marginBottom: 28,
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
  resendBox: {
    alignItems: "center",
    marginTop: "auto",
    marginBottom: 16,
  },
  resendLabel: {
    fontSize: 13,
    color: "#6B4226",
    opacity: 0.7,
  },
  resendRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  resendLink: {
    fontSize: 13,
    color: "#3D5A2A",
    fontWeight: "800",
    textDecorationLine: "underline",
  },
  timerText: {
    fontSize: 13,
    color: "#999",
  },
  bottomSection: {
    paddingHorizontal: 24,
    paddingBottom: 28,
    gap: 10,
  },
  confirmButton: {
    backgroundColor: "#3D5A2A",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  confirmButtonDisabled: {
    opacity: 0.5,
    backgroundColor: "#A0AFA0", 
  },
  confirmButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  backButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#EDE6D3",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  backButtonText: {
    color: "#6B4226",
    fontSize: 15,
    fontWeight: "700",
  },
});