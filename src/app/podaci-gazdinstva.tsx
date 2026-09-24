import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import { useSeller } from "../context/SellerContext";
import { useProducts } from "../context/ProductContext";
import { useOrders } from "../context/OrderContext";

export default function PodaciGazdinstvaScreen() {
    const router = useRouter();

    const {
        promeniNazivProdavcaUPorudzbinama,
    } = useOrders();

    const {
        profilProdavca,
        izmeniProfilProdavca,
    } = useSeller();

    const {
        promeniNazivProdavca,
    } = useProducts();

    const [naziv, setNaziv] = useState(
        profilProdavca.naziv
    );

    const [vlasnik, setVlasnik] = useState(
        profilProdavca.vlasnik
    );

    const [telefon, setTelefon] = useState(
        profilProdavca.telefon
    );

    const [email, setEmail] = useState(
        profilProdavca.email
    );

    const [adresa, setAdresa] = useState(
        profilProdavca.adresa
    );

    const [grad, setGrad] = useState(
        profilProdavca.grad
    );

    const [opis, setOpis] = useState(
        profilProdavca.opis
    );

    const sacuvaj = () => {
        if (!naziv.trim()) {
            Alert.alert(
                "Nedostaje naziv",
                "Unesite naziv gazdinstva."
            );
            return;
        }

        if (!vlasnik.trim()) {
            Alert.alert(
                "Nedostaje vlasnik",
                "Unesite ime i prezime vlasnika."
            );
            return;
        }

        if (!telefon.trim()) {
            Alert.alert(
                "Nedostaje telefon",
                "Unesite broj telefona."
            );
            return;
        }

        if (!adresa.trim()) {
            Alert.alert(
                "Nedostaje adresa",
                "Unesite adresu gazdinstva."
            );
            return;
        }

        if (!grad.trim()) {
            Alert.alert(
                "Nedostaje grad",
                "Unesite grad."
            );
            return;
        }

        const stariNaziv =
            profilProdavca.naziv;

        const noviNaziv =
            naziv.trim();

        if (stariNaziv !== noviNaziv) {
            promeniNazivProdavca(
                stariNaziv,
                noviNaziv
            );

            promeniNazivProdavcaUPorudzbinama(
                stariNaziv,
                noviNaziv
            );
        }

        izmeniProfilProdavca({
            naziv: naziv.trim(),
            vlasnik: vlasnik.trim(),
            telefon: telefon.trim(),
            email: email.trim(),
            adresa: adresa.trim(),
            grad: grad.trim(),
            opis: opis.trim(),
        });

        Alert.alert(
            "Sačuvano",
            "Podaci gazdinstva su uspešno izmenjeni.",
            [
                {
                    text: "U redu",
                    onPress: () =>
                        router.back(),
                },
            ]
        );
    };

    return (
        <View style={styles.screen}>
            <ScrollView
                contentContainerStyle={
                    styles.content
                }
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                <Pressable
                    style={styles.backButton}
                    onPress={() => router.back()}
                >
                    <Text style={styles.backText}>
                        ← Nazad
                    </Text>
                </Pressable>

                <Text style={styles.brand}>
                    e-pijaca • Prodavac
                </Text>

                <Text style={styles.title}>
                    Podaci gazdinstva
                </Text>

                <Text style={styles.subtitle}>
                    Uredi osnovne podatke koji
                    predstavljaju tvoje gazdinstvo.
                </Text>

                <Text style={styles.label}>
                    Naziv gazdinstva
                </Text>

                <TextInput
                    style={styles.input}
                    value={naziv}
                    onChangeText={setNaziv}
                    placeholder="npr. Gazdinstvo Petrović"
                />

                <Text style={styles.label}>
                    Ime i prezime vlasnika
                </Text>

                <TextInput
                    style={styles.input}
                    value={vlasnik}
                    onChangeText={setVlasnik}
                    placeholder="npr. Petar Petrović"
                />

                <Text style={styles.label}>
                    Telefon
                </Text>

                <TextInput
                    style={styles.input}
                    value={telefon}
                    onChangeText={setTelefon}
                    placeholder="+381..."
                    keyboardType="phone-pad"
                />

                <Text style={styles.label}>
                    Email
                </Text>

                <TextInput
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                    placeholder="email@example.com"
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <Text style={styles.label}>
                    Adresa
                </Text>

                <TextInput
                    style={styles.input}
                    value={adresa}
                    onChangeText={setAdresa}
                    placeholder="Ulica i broj"
                />

                <Text style={styles.label}>
                    Grad
                </Text>

                <TextInput
                    style={styles.input}
                    value={grad}
                    onChangeText={setGrad}
                    placeholder="npr. Beograd"
                />

                <Text style={styles.label}>
                    Opis gazdinstva
                </Text>

                <TextInput
                    style={[
                        styles.input,
                        styles.descriptionInput,
                    ]}
                    value={opis}
                    onChangeText={setOpis}
                    placeholder="Napiši nešto o svom gazdinstvu..."
                    multiline
                    textAlignVertical="top"
                />

                <Pressable
                    style={styles.saveButton}
                    onPress={sacuvaj}
                >
                    <Text style={styles.saveButtonText}>
                        Sačuvaj izmene
                    </Text>
                </Pressable>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#ffffff",
    },

    content: {
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 50,
    },

    backButton: {
        alignSelf: "flex-start",
        marginBottom: 20,
    },

    backText: {
        color: "#3D5A2A",
        fontSize: 16,
        fontWeight: "600",
    },

    brand: {
        color: "#6FAF4F",
        fontSize: 14,
        fontWeight: "700",
    },

    title: {
        fontSize: 30,
        fontWeight: "bold",
        marginTop: 6,
    },

    subtitle: {
        color: "#777777",
        fontSize: 14,
        lineHeight: 20,
        marginTop: 7,
        marginBottom: 30,
    },

    label: {
        fontSize: 13,
        fontWeight: "600",
        marginBottom: 7,
    },

    input: {
        backgroundColor: "#f5f5f5",
        borderRadius: 13,
        paddingHorizontal: 15,
        paddingVertical: 14,
        fontSize: 15,
        marginBottom: 17,
    },

    descriptionInput: {
        minHeight: 110,
    },

    saveButton: {
        backgroundColor: "#6FAF4F",
        borderRadius: 15,
        paddingVertical: 17,
        alignItems: "center",
        marginTop: 10,
    },

    saveButtonText: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "bold",
    },
});