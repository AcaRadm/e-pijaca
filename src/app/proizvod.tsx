import {
    useLocalSearchParams,
    useRouter,
} from "expo-router";
import { useState } from "react";
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { useCart } from "../context/CartContext";
import { useProducts } from "../context/ProductContext";

export default function ProizvodScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams();

    const { proizvodi } = useProducts();
    const { korpa, dodajUKorpu } = useCart();

    const [kolicina, setKolicina] =
        useState(1);

    const proizvod = proizvodi.find(
        (stavka) =>
            stavka.id === Number(id)
    );

    // Ako proizvod ne postoji
    if (!proizvod) {
        return (
            <View style={styles.notFound}>
                <Text style={styles.notFoundEmoji}>
                    ❌
                </Text>

                <Text style={styles.notFoundTitle}>
                    Proizvod nije pronađen
                </Text>

                <Text style={styles.notFoundText}>
                    Ovaj proizvod više ne postoji ili
                    je obrisan.
                </Text>

                <Pressable
                    style={styles.backToSearchButton}
                    onPress={() =>
                        router.replace("/pretraga")
                    }
                >
                    <Text
                        style={
                            styles.backToSearchButtonText
                        }
                    >
                        Nazad na pretragu
                    </Text>
                </Pressable>
            </View>
        );
    }

    const imaNaStanju =
        proizvod.dostupno &&
        proizvod.zaliha > 0;

    const smanjiKolicinu = () => {
        if (kolicina > 1) {
            setKolicina(
                (trenutna) => trenutna - 1
            );
        }
    };

    const povecajKolicinu = () => {
        if (!imaNaStanju) {
            return;
        }

        if (kolicina >= proizvod.zaliha) {
            Alert.alert(
                "Nema više na stanju",
                `Trenutno je dostupno najviše ${proizvod.zaliha} ${proizvod.jedinica}.`
            );
            return;
        }

        setKolicina(
            (trenutna) => trenutna + 1
        );
    };

    const ukupnaCena =
        proizvod.cena * kolicina;

    const dodajProizvodUKorpu = () => {
        const vecUKorpi =
            korpa.find((stavka) => stavka.id === proizvod.id)?.kolicina ?? 0;

        if (vecUKorpi + kolicina > proizvod.zaliha) {
            Alert.alert(
                "Nedovoljno na stanju",
                `U korpi već imaš ${vecUKorpi} ${proizvod.jedinica}. Maksimalno je dostupno ${proizvod.zaliha} ${proizvod.jedinica}.`
            );
            return;
        }

        dodajUKorpu(
            {
                id: proizvod.id,
                naziv: proizvod.naziv,
                prodavac: proizvod.prodavac,
                cena: proizvod.cena,
                jedinica: proizvod.jedinica,
                emoji: proizvod.emoji,
            },
            kolicina
        );

        router.push("/korpa");
    };

    return (
        <View style={styles.screen}>
            <ScrollView
                contentContainerStyle={
                    styles.content
                }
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

                {/* SLIKA / EMOJI */}
                <View
                    style={styles.imageContainer}
                >
                    <Text style={styles.emoji}>
                        {proizvod.emoji}
                    </Text>
                </View>

                {/* KATEGORIJA */}
                <Text style={styles.category}>
                    {proizvod.kategorija}
                </Text>

                {/* NAZIV */}
                <Text style={styles.title}>
                    {proizvod.naziv}
                </Text>

                {/* PRODAVAC */}
                <View style={styles.sellerRow}>
                    <Text style={styles.sellerIcon}>
                        👨‍🌾
                    </Text>

                    <View>
                        <Text
                            style={styles.sellerLabel}
                        >
                            Prodavac
                        </Text>

                        <Text
                            style={styles.sellerName}
                        >
                            {proizvod.prodavac}
                        </Text>
                    </View>
                </View>

                {/* CENA I DOSTUPNOST */}
                <View style={styles.priceRow}>
                    <View>
                        <Text style={styles.priceLabel}>
                            Cena
                        </Text>

                        <Text style={styles.price}>
                            {proizvod.cena} RSD/
                            {proizvod.jedinica}
                        </Text>
                    </View>

                    <Text
                        style={
                            imaNaStanju
                                ? styles.available
                                : styles.unavailable
                        }
                    >
                        {imaNaStanju
                            ? "● Dostupno"
                            : "● Nije dostupno"}
                    </Text>
                </View>

                {/* ZALIHA */}
                <View
                    style={[
                        styles.stockBox,
                        !imaNaStanju &&
                        styles.stockBoxEmpty,
                    ]}
                >
                    <View>
                        <Text style={styles.stockLabel}>
                            NA STANJU
                        </Text>

                        <Text
                            style={[
                                styles.stockValue,
                                !imaNaStanju &&
                                styles.stockValueEmpty,
                            ]}
                        >
                            {proizvod.zaliha}{" "}
                            {proizvod.jedinica}
                        </Text>
                    </View>

                    <Text style={styles.stockEmoji}>
                        {imaNaStanju ? "📦" : "🚫"}
                    </Text>
                </View>

                {/* OPIS */}
                <Text style={styles.sectionTitle}>
                    O proizvodu
                </Text>

                <Text style={styles.description}>
                    {proizvod.opis ||
                        "Nema dodatnog opisa za ovaj proizvod."}
                </Text>

                {/* KOLIČINA */}
                <Text style={styles.sectionTitle}>
                    Količina
                </Text>

                {imaNaStanju ? (
                    <>
                        <View
                            style={
                                styles.quantityContainer
                            }
                        >
                            <Pressable
                                style={[
                                    styles.quantityButton,
                                    kolicina === 1 &&
                                    styles.quantityButtonDisabled,
                                ]}
                                onPress={smanjiKolicinu}
                            >
                                <Text
                                    style={
                                        styles.quantityButtonText
                                    }
                                >
                                    −
                                </Text>
                            </Pressable>

                            <View
                                style={
                                    styles.quantityValue
                                }
                            >
                                <Text
                                    style={
                                        styles.quantityNumber
                                    }
                                >
                                    {kolicina}
                                </Text>

                                <Text
                                    style={
                                        styles.quantityUnit
                                    }
                                >
                                    {proizvod.jedinica}
                                </Text>
                            </View>

                            <Pressable
                                style={[
                                    styles.quantityButton,
                                    kolicina >=
                                    proizvod.zaliha &&
                                    styles.quantityButtonDisabled,
                                ]}
                                onPress={
                                    povecajKolicinu
                                }
                            >
                                <Text
                                    style={
                                        styles.quantityButtonText
                                    }
                                >
                                    +
                                </Text>
                            </Pressable>
                        </View>

                        <Text
                            style={
                                styles.quantityHelp
                            }
                        >
                            Maksimalno možeš poručiti{" "}
                            {proizvod.zaliha}{" "}
                            {proizvod.jedinica}.
                        </Text>
                    </>
                ) : (
                    <View
                        style={
                            styles.noStockMessage
                        }
                    >
                        <Text
                            style={
                                styles.noStockText
                            }
                        >
                            Ovaj proizvod trenutno nema
                            na stanju.
                        </Text>
                    </View>
                )}

                {/* UKUPNO */}
                {imaNaStanju && (
                    <View
                        style={
                            styles.totalContainer
                        }
                    >
                        <Text
                            style={
                                styles.totalLabel
                            }
                        >
                            Ukupno
                        </Text>

                        <Text
                            style={
                                styles.totalPrice
                            }
                        >
                            {ukupnaCena} RSD
                        </Text>
                    </View>
                )}

                {/* DODAJ U KORPU */}
                <Pressable
                    style={[
                        styles.cartButton,
                        !imaNaStanju &&
                        styles.cartButtonDisabled,
                    ]}
                    onPress={dodajProizvodUKorpu}
                    disabled={!imaNaStanju}
                >
                    <Text
                        style={
                            styles.cartButtonText
                        }
                    >
                        {imaNaStanju
                            ? "🛒 Dodaj u korpu"
                            : "Trenutno nema na stanju"}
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

    imageContainer: {
        height: 230,
        backgroundColor: "#f5f7f3",
        borderRadius: 25,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 25,
    },

    emoji: {
        fontSize: 110,
    },

    category: {
        color: "#6FAF4F",
        fontSize: 13,
        fontWeight: "700",
    },

    title: {
        fontSize: 29,
        fontWeight: "bold",
        marginTop: 6,
    },

    sellerRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 18,
        backgroundColor: "#f7f7f7",
        padding: 13,
        borderRadius: 14,
    },

    sellerIcon: {
        fontSize: 30,
        marginRight: 12,
    },

    sellerLabel: {
        color: "#888888",
        fontSize: 11,
    },

    sellerName: {
        fontSize: 14,
        fontWeight: "600",
        marginTop: 2,
    },

    priceRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 25,
    },

    priceLabel: {
        color: "#888888",
        fontSize: 12,
    },

    price: {
        color: "#3D5A2A",
        fontSize: 23,
        fontWeight: "bold",
        marginTop: 3,
    },

    available: {
        color: "#57933b",
        fontSize: 12,
        fontWeight: "700",
    },

    unavailable: {
        color: "#d9534f",
        fontSize: 12,
        fontWeight: "700",
    },

    stockBox: {
        backgroundColor: "#f0f7ec",
        borderRadius: 14,
        paddingHorizontal: 15,
        paddingVertical: 13,
        marginTop: 18,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    stockBoxEmpty: {
        backgroundColor: "#f8eeee",
    },

    stockLabel: {
        color: "#888888",
        fontSize: 9,
        fontWeight: "700",
    },

    stockValue: {
        color: "#3D5A2A",
        fontSize: 17,
        fontWeight: "bold",
        marginTop: 3,
    },

    stockValueEmpty: {
        color: "#b94040",
    },

    stockEmoji: {
        fontSize: 25,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 30,
        marginBottom: 10,
    },

    description: {
        color: "#666666",
        fontSize: 14,
        lineHeight: 21,
    },

    quantityContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
        marginTop: 5,
    },

    quantityButton: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: "#eaf4e3",
        alignItems: "center",
        justifyContent: "center",
    },

    quantityButtonDisabled: {
        opacity: 0.4,
    },

    quantityButtonText: {
        color: "#3D5A2A",
        fontSize: 27,
        fontWeight: "600",
    },

    quantityValue: {
        minWidth: 80,
        alignItems: "center",
    },

    quantityNumber: {
        fontSize: 25,
        fontWeight: "bold",
    },

    quantityUnit: {
        color: "#777777",
        fontSize: 11,
        marginTop: 2,
    },

    quantityHelp: {
        color: "#888888",
        fontSize: 11,
        textAlign: "center",
        marginTop: 12,
    },

    noStockMessage: {
        backgroundColor: "#f8eeee",
        borderRadius: 13,
        padding: 14,
    },

    noStockText: {
        color: "#b94040",
        textAlign: "center",
        fontSize: 13,
        fontWeight: "600",
    },

    totalContainer: {
        backgroundColor: "#f7f7f7",
        borderRadius: 16,
        padding: 17,
        marginTop: 30,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    totalLabel: {
        fontSize: 15,
        color: "#666666",
    },

    totalPrice: {
        fontSize: 21,
        fontWeight: "bold",
        color: "#3D5A2A",
    },

    cartButton: {
        backgroundColor: "#6FAF4F",
        borderRadius: 15,
        paddingVertical: 17,
        alignItems: "center",
        marginTop: 18,
    },

    cartButtonDisabled: {
        backgroundColor: "#bbbbbb",
    },

    cartButtonText: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "bold",
    },

    notFound: {
        flex: 1,
        backgroundColor: "#ffffff",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 25,
    },

    notFoundEmoji: {
        fontSize: 55,
    },

    notFoundTitle: {
        fontSize: 21,
        fontWeight: "bold",
        marginTop: 15,
    },

    notFoundText: {
        color: "#777777",
        textAlign: "center",
        marginTop: 7,
    },

    backToSearchButton: {
        backgroundColor: "#6FAF4F",
        borderRadius: 12,
        paddingHorizontal: 20,
        paddingVertical: 13,
        marginTop: 20,
    },

    backToSearchButtonText: {
        color: "#ffffff",
        fontWeight: "bold",
    },
});