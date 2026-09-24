import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import { useUser } from "../context/UserContext";

export default function LicniPodaciScreen() {
    const router = useRouter();
    const { profil, izmeniProfil } = useUser();

    const [ime, setIme] = useState(profil.ime);
    const [prezime, setPrezime] = useState(profil.prezime);
    const [telefon, setTelefon] = useState(profil.telefon);
    const [adresa, setAdresa] = useState(profil.adresa);
    const [grad, setGrad] = useState(profil.grad);

    const sacuvajPodatke = () => {
        if (
            !ime.trim() ||
            !prezime.trim() ||
            !telefon.trim() ||
            !adresa.trim() ||
            !grad.trim()
        ) {
            Alert.alert(
                "Nedostaju podaci",
                "Popuni sva polja pre čuvanja."
            );
            return;
        }

        izmeniProfil({
            ime: ime.trim(),
            prezime: prezime.trim(),
            telefon: telefon.trim(),
            adresa: adresa.trim(),
            grad: grad.trim(),
        });

        Alert.alert(
            "Uspešno",
            "Podaci su sačuvani.",
            [
                {
                    text: "U redu",
                    onPress: () => router.back(),
                },
            ]
        );
    };

    return (
        <KeyboardAvoidingView
            style={styles.screen}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <ScrollView
                contentContainerStyle={styles.content}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.header}>
                    <Pressable
                        style={styles.backButton}
                        onPress={() => router.back()}
                    >
                        <Text style={styles.backText}>‹</Text>
                    </Pressable>

                    <Text style={styles.title}>Lični podaci</Text>

                    <View style={styles.headerSpacer} />
                </View>

                <Text style={styles.description}>
                    Unesi podatke koji će se koristiti prilikom poručivanja.
                </Text>

                <Text style={styles.label}>Ime</Text>
                <TextInput
                    style={styles.input}
                    value={ime}
                    onChangeText={setIme}
                    placeholder="Unesi ime"
                />

                <Text style={styles.label}>Prezime</Text>
                <TextInput
                    style={styles.input}
                    value={prezime}
                    onChangeText={setPrezime}
                    placeholder="Unesi prezime"
                />

                <Text style={styles.label}>Telefon</Text>
                <TextInput
                    style={styles.input}
                    value={telefon}
                    onChangeText={setTelefon}
                    placeholder="npr. 061 123 4567"
                    keyboardType="phone-pad"
                />

                <Text style={styles.label}>Adresa</Text>
                <TextInput
                    style={styles.input}
                    value={adresa}
                    onChangeText={setAdresa}
                    placeholder="Ulica i broj"
                />

                <Text style={styles.label}>Grad</Text>
                <TextInput
                    style={styles.input}
                    value={grad}
                    onChangeText={setGrad}
                    placeholder="Unesi grad"
                />

                <Pressable
                    style={styles.saveButton}
                    onPress={sacuvajPodatke}
                >
                    <Text style={styles.saveButtonText}>
                        Sačuvaj podatke
                    </Text>
                </Pressable>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#ffffff",
    },

    content: {
        paddingHorizontal: 20,
        paddingTop: 55,
        paddingBottom: 40,
    },

    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 20,
    },

    backButton: {
        width: 40,
        height: 40,
        justifyContent: "center",
        alignItems: "center",
    },

    backText: {
        fontSize: 38,
        lineHeight: 40,
        color: "#2e7d32",
    },

    headerSpacer: {
        width: 40,
    },

    title: {
        fontSize: 26,
        fontWeight: "bold",
    },

    description: {
        fontSize: 14,
        color: "#777777",
        lineHeight: 20,
        marginBottom: 30,
    },

    label: {
        fontSize: 15,
        fontWeight: "600",
        marginBottom: 8,
    },

    input: {
        backgroundColor: "#f7f7f7",
        borderWidth: 1,
        borderColor: "#e5e5e5",
        borderRadius: 14,
        paddingHorizontal: 15,
        paddingVertical: 14,
        fontSize: 16,
        marginBottom: 20,
    },

    saveButton: {
        backgroundColor: "#2e7d32",
        paddingVertical: 16,
        borderRadius: 14,
        alignItems: "center",
        marginTop: 10,
    },

    saveButtonText: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "bold",
    },
});