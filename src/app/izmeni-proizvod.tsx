import { useEffect, useState } from "react";
import {
    useLocalSearchParams,
    useRouter,
} from "expo-router";
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import { useProducts } from "../context/ProductContext";

const kategorije = [
    "Povrće",
    "Voće",
    "Jaja",
    "Mlečni proizvodi",
];

const jedinice = [
    "kg",
    "kom",
    "10 kom",
    "l",
];

export default function IzmeniProizvodScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams();

    const {
        proizvodi,
        izmeniProizvod,
    } = useProducts();

    const proizvod = proizvodi.find(
        (stavka) =>
            stavka.id === Number(id)
    );

    const [naziv, setNaziv] = useState("");
    const [cena, setCena] = useState("");
    const [jedinica, setJedinica] =
        useState("kg");
    const [emoji, setEmoji] = useState("");
    const [kategorija, setKategorija] =
        useState("Povrće");
    const [opis, setOpis] = useState("");
    const [zaliha, setZaliha] = useState("");

    useEffect(() => {
        if (!proizvod) {
            return;
        }

        setNaziv(proizvod.naziv);
        setCena(proizvod.cena.toString());
        setJedinica(proizvod.jedinica);
        setEmoji(proizvod.emoji);
        setKategorija(proizvod.kategorija);
        setOpis(proizvod.opis);
        setZaliha(proizvod.zaliha.toString());
    }, [proizvod]);

    if (!proizvod) {
        return (
            <View style={styles.notFound}>
                <Text style={styles.notFoundEmoji}>
                    ❌
                </Text>

                <Text style={styles.notFoundTitle}>
                    Proizvod nije pronađen
                </Text>

                <Pressable
                    style={styles.backHomeButton}
                    onPress={() =>
                        router.replace(
                            "/prodavac-proizvodi"
                        )
                    }
                >
                    <Text
                        style={styles.backHomeButtonText}
                    >
                        Nazad na proizvode
                    </Text>
                </Pressable>
            </View>
        );
    }

    const sacuvajIzmene = () => {
        if (!naziv.trim()) {
            Alert.alert(
                "Nedostaje naziv",
                "Unesite naziv proizvoda."
            );
            return;
        }

        if (!cena.trim()) {
            Alert.alert(
                "Nedostaje cena",
                "Unesite cenu proizvoda."
            );
            return;
        }

        const brojCena = Number(
            cena.replace(",", ".")
        );

        if (
            Number.isNaN(brojCena) ||
            brojCena <= 0
        ) {
            Alert.alert(
                "Neispravna cena",
                "Unesite ispravnu cenu proizvoda."
            );
            return;
        }

        if (!zaliha.trim()) {
            Alert.alert(
                "Nedostaje količina",
                "Unesite količinu proizvoda na stanju."
            );
            return;
        }

        const brojZaliha = Number(
            zaliha.replace(",", ".")
        );

        if (
            Number.isNaN(brojZaliha) ||
            brojZaliha < 0
        ) {
            Alert.alert(
                "Neispravna količina",
                "Unesite ispravnu količinu na stanju."
            );
            return;
        }

        if (!emoji.trim()) {
            Alert.alert(
                "Nedostaje emoji",
                "Dodajte emoji za proizvod."
            );
            return;
        }

        izmeniProizvod(
            proizvod.id,
            {
                naziv: naziv.trim(),
                cena: brojCena,
                jedinica,
                emoji: emoji.trim(),
                kategorija,
                opis: opis.trim(),
                zaliha: brojZaliha,
            }
        );

        Alert.alert(
            "Izmene sačuvane",
            "Proizvod je uspešno izmenjen.",
            [
                {
                    text: "U redu",
                    onPress: () =>
                        router.replace(
                            "/prodavac-proizvodi"
                        ),
                },
            ]
        );
    };

    const brojZalihaZaPregled = Number(
        zaliha.replace(",", ".")
    );

    const imaNaStanju =
        !Number.isNaN(brojZalihaZaPregled) &&
        brojZalihaZaPregled > 0;

    return (
        <View style={styles.screen}>
            <ScrollView
                contentContainerStyle={styles.content}
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="on-drag"
                showsVerticalScrollIndicator={false}
            >
                {/* NAZAD */}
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
                    Izmeni proizvod
                </Text>

                <Text style={styles.subtitle}>
                    Promeni podatke o proizvodu i
                    sačuvaj izmene.
                </Text>

                {/* NAZIV */}
                <Text style={styles.label}>
                    Naziv proizvoda
                </Text>

                <TextInput
                    style={styles.input}
                    value={naziv}
                    onChangeText={setNaziv}
                    placeholder="Naziv proizvoda"
                />

                {/* EMOJI */}
                <Text style={styles.label}>
                    Emoji proizvoda
                </Text>

                <TextInput
                    style={styles.input}
                    value={emoji}
                    onChangeText={setEmoji}
                    placeholder="npr. 🍅"
                    maxLength={4}
                />

                {/* CENA */}
                <Text style={styles.label}>
                    Cena
                </Text>

                <TextInput
                    style={styles.input}
                    value={cena}
                    onChangeText={setCena}
                    placeholder="Cena"
                    keyboardType="decimal-pad"
                />

                {/* JEDINICA */}
                <Text style={styles.label}>
                    Jedinica prodaje
                </Text>

                <View
                    style={styles.optionsContainer}
                >
                    {jedinice.map((stavka) => (
                        <Pressable
                            key={stavka}
                            style={[
                                styles.option,
                                jedinica === stavka &&
                                styles.optionActive,
                            ]}
                            onPress={() =>
                                setJedinica(stavka)
                            }
                        >
                            <Text
                                style={[
                                    styles.optionText,
                                    jedinica === stavka &&
                                    styles.optionTextActive,
                                ]}
                            >
                                {stavka}
                            </Text>
                        </Pressable>
                    ))}
                </View>

                {/* ZALIHA */}
                <Text style={styles.label}>
                    Količina na stanju
                </Text>

                <TextInput
                    style={styles.input}
                    value={zaliha}
                    onChangeText={setZaliha}
                    placeholder={`npr. 20 ${jedinica}`}
                    keyboardType="decimal-pad"
                />

                <Text style={styles.stockHelp}>
                    Trenutno stanje proizvoda. Možeš ga
                    povećati kada dopuniš zalihe.
                </Text>

                {/* KATEGORIJA */}
                <Text style={styles.label}>
                    Kategorija
                </Text>

                <View
                    style={styles.optionsContainer}
                >
                    {kategorije.map((stavka) => (
                        <Pressable
                            key={stavka}
                            style={[
                                styles.categoryOption,
                                kategorija === stavka &&
                                styles.optionActive,
                            ]}
                            onPress={() =>
                                setKategorija(stavka)
                            }
                        >
                            <Text
                                style={[
                                    styles.optionText,
                                    kategorija === stavka &&
                                    styles.optionTextActive,
                                ]}
                            >
                                {stavka}
                            </Text>
                        </Pressable>
                    ))}
                </View>

                {/* OPIS */}
                <Text style={styles.label}>
                    Opis proizvoda
                </Text>

                <TextInput
                    style={[
                        styles.input,
                        styles.descriptionInput,
                    ]}
                    value={opis}
                    onChangeText={setOpis}
                    placeholder="Opis proizvoda..."
                    multiline
                    textAlignVertical="top"
                />

                {/* PREGLED */}
                <Text style={styles.previewTitle}>
                    Pregled
                </Text>

                <View style={styles.previewCard}>
                    <View style={styles.previewEmoji}>
                        <Text
                            style={styles.previewEmojiText}
                        >
                            {emoji || "🥕"}
                        </Text>
                    </View>

                    <View style={styles.previewInfo}>
                        <Text
                            style={styles.previewName}
                        >
                            {naziv || "Naziv proizvoda"}
                        </Text>

                        <Text
                            style={styles.previewSeller}
                        >
                            {proizvod.prodavac}
                        </Text>

                        <Text
                            style={styles.previewPrice}
                        >
                            {cena || "0"} RSD/
                            {jedinica}
                        </Text>

                        <Text
                            style={
                                imaNaStanju
                                    ? styles.previewAvailable
                                    : styles.previewUnavailable
                            }
                        >
                            {imaNaStanju
                                ? `● Na stanju: ${zaliha} ${jedinica}`
                                : "● Nema na stanju"}
                        </Text>
                    </View>
                </View>

                {/* SAČUVAJ */}
                <Pressable
                    style={styles.saveButton}
                    onPress={sacuvajIzmene}
                >
                    <Text
                        style={styles.saveButtonText}
                    >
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
        fontSize: 16,
        fontWeight: "600",
        color: "#3D5A2A",
    },

    brand: {
        color: "#6FAF4F",
        fontSize: 13,
        fontWeight: "700",
        marginBottom: 6,
    },

    title: {
        fontSize: 30,
        fontWeight: "bold",
    },

    subtitle: {
        fontSize: 14,
        color: "#777777",
        lineHeight: 20,
        marginTop: 7,
        marginBottom: 30,
    },

    label: {
        fontSize: 14,
        fontWeight: "700",
        marginBottom: 8,
        marginTop: 8,
    },

    input: {
        backgroundColor: "#f5f5f5",
        borderRadius: 13,
        paddingHorizontal: 15,
        paddingVertical: 14,
        fontSize: 16,
        marginBottom: 17,
    },

    stockHelp: {
        color: "#888888",
        fontSize: 11,
        marginTop: -10,
        marginBottom: 17,
    },

    descriptionInput: {
        minHeight: 110,
    },

    optionsContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 9,
        marginBottom: 20,
    },

    option: {
        backgroundColor: "#f5f5f5",
        paddingHorizontal: 18,
        paddingVertical: 11,
        borderRadius: 12,
    },

    categoryOption: {
        backgroundColor: "#f5f5f5",
        paddingHorizontal: 15,
        paddingVertical: 11,
        borderRadius: 12,
    },

    optionActive: {
        backgroundColor: "#6FAF4F",
    },

    optionText: {
        color: "#555555",
        fontWeight: "600",
        fontSize: 13,
    },

    optionTextActive: {
        color: "#ffffff",
    },

    previewTitle: {
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 10,
        marginBottom: 13,
    },

    previewCard: {
        backgroundColor: "#f7f7f7",
        borderRadius: 18,
        padding: 15,
        flexDirection: "row",
        alignItems: "center",
    },

    previewEmoji: {
        width: 75,
        height: 75,
        borderRadius: 16,
        backgroundColor: "#ffffff",
        alignItems: "center",
        justifyContent: "center",
    },

    previewEmojiText: {
        fontSize: 40,
    },

    previewInfo: {
        flex: 1,
        marginLeft: 15,
    },

    previewName: {
        fontSize: 17,
        fontWeight: "bold",
    },

    previewSeller: {
        color: "#777777",
        fontSize: 12,
        marginTop: 4,
    },

    previewPrice: {
        fontSize: 15,
        fontWeight: "700",
        color: "#3D5A2A",
        marginTop: 7,
    },

    previewAvailable: {
        color: "#57933b",
        fontSize: 11,
        fontWeight: "600",
        marginTop: 6,
    },

    previewUnavailable: {
        color: "#d9534f",
        fontSize: 11,
        fontWeight: "600",
        marginTop: 6,
    },

    saveButton: {
        backgroundColor: "#6FAF4F",
        borderRadius: 14,
        paddingVertical: 17,
        alignItems: "center",
        marginTop: 25,
    },

    saveButtonText: {
        color: "#ffffff",
        fontSize: 17,
        fontWeight: "bold",
    },

    notFound: {
        flex: 1,
        backgroundColor: "#ffffff",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 20,
    },

    notFoundEmoji: {
        fontSize: 55,
    },

    notFoundTitle: {
        fontSize: 21,
        fontWeight: "bold",
        marginTop: 15,
    },

    backHomeButton: {
        backgroundColor: "#6FAF4F",
        paddingHorizontal: 20,
        paddingVertical: 13,
        borderRadius: 12,
        marginTop: 20,
    },

    backHomeButtonText: {
        color: "#ffffff",
        fontWeight: "bold",
    },
});