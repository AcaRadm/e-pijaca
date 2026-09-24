import { useState } from "react";
import {
    useLocalSearchParams,
    useRouter,
} from "expo-router";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import { useProducts } from "../context/ProductContext";

const kategorije = [
    "Sve",
    "Povrće",
    "Voće",
    "Jaja",
    "Mlečni proizvodi",
];

export default function PretragaScreen() {
    const router = useRouter();

    const params =
        useLocalSearchParams<{
            kategorija?: string;
        }>();

    const { proizvodi } = useProducts();

    const [pretraga, setPretraga] =
        useState("");

    const [izabranaKategorija, setIzabranaKategorija] =
        useState(
            typeof params.kategorija === "string" &&
                kategorije.includes(params.kategorija)
                ? params.kategorija
                : "Sve"
        );

    // Kupcu prikazujemo samo dostupne proizvode.
    const filtriraniProizvodi = proizvodi.filter(
        (proizvod) => {
            const odgovaraPretrazi =
                proizvod.naziv
                    .toLowerCase()
                    .includes(
                        pretraga.toLowerCase().trim()
                    ) ||
                proizvod.prodavac
                    .toLowerCase()
                    .includes(
                        pretraga.toLowerCase().trim()
                    );

            const odgovaraKategoriji =
                izabranaKategorija === "Sve" ||
                proizvod.kategorija ===
                izabranaKategorija;

            return (
                proizvod.dostupno &&
                proizvod.zaliha > 0 &&
                odgovaraPretrazi &&
                odgovaraKategoriji
            );
        }
    );

    return (
        <View style={styles.screen}>
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="on-drag"
            >
                <Text style={styles.brand}>
                    e-pijaca
                </Text>

                <Text style={styles.title}>
                    Pretraga
                </Text>

                <Text style={styles.subtitle}>
                    Pronađi sveže proizvode domaćih
                    proizvođača.
                </Text>

                {/* PRETRAGA */}
                <View style={styles.searchContainer}>
                    <Text style={styles.searchIcon}>
                        🔎
                    </Text>

                    <TextInput
                        style={styles.searchInput}
                        placeholder="Pretraži proizvode..."
                        value={pretraga}
                        onChangeText={setPretraga}
                    />

                    {pretraga.length > 0 && (
                        <Pressable
                            onPress={() =>
                                setPretraga("")
                            }
                        >
                            <Text style={styles.clearText}>
                                ✕
                            </Text>
                        </Pressable>
                    )}
                </View>

                {/* KATEGORIJE */}
                <Text style={styles.sectionTitle}>
                    Kategorije
                </Text>

                <View
                    style={styles.categoriesContainer}
                >
                    {kategorije.map(
                        (kategorija) => (
                            <Pressable
                                key={kategorija}
                                style={[
                                    styles.categoryButton,
                                    izabranaKategorija ===
                                    kategorija &&
                                    styles.categoryButtonActive,
                                ]}
                                onPress={() =>
                                    setIzabranaKategorija(
                                        kategorija
                                    )
                                }
                            >
                                <Text
                                    style={[
                                        styles.categoryText,
                                        izabranaKategorija ===
                                        kategorija &&
                                        styles.categoryTextActive,
                                    ]}
                                >
                                    {kategorija}
                                </Text>
                            </Pressable>
                        )
                    )}
                </View>

                {/* REZULTATI */}
                <View style={styles.resultsHeader}>
                    <Text style={styles.sectionTitle}>
                        Proizvodi
                    </Text>

                    <Text style={styles.resultCount}>
                        {filtriraniProizvodi.length}
                    </Text>
                </View>

                {filtriraniProizvodi.length ===
                    0 ? (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyEmoji}>
                            🔎
                        </Text>

                        <Text style={styles.emptyTitle}>
                            Nema proizvoda
                        </Text>

                        <Text style={styles.emptyText}>
                            Pokušaj drugu pretragu ili
                            kategoriju.
                        </Text>

                        <Pressable
                            style={styles.resetButton}
                            onPress={() => {
                                setPretraga("");
                                setIzabranaKategorija(
                                    "Sve"
                                );
                            }}
                        >
                            <Text
                                style={styles.resetButtonText}
                            >
                                Prikaži sve
                            </Text>
                        </Pressable>
                    </View>
                ) : (
                    filtriraniProizvodi.map(
                        (proizvod) => (
                            <Pressable
                                key={proizvod.id}
                                style={styles.productCard}
                                onPress={() =>
                                    router.push({
                                        pathname: "/proizvod",
                                        params: {
                                            id: proizvod.id.toString(),
                                        },
                                    })
                                }
                            >
                                <View
                                    style={
                                        styles.productEmojiContainer
                                    }
                                >
                                    <Text
                                        style={
                                            styles.productEmoji
                                        }
                                    >
                                        {proizvod.emoji}
                                    </Text>
                                </View>

                                <View
                                    style={styles.productInfo}
                                >
                                    <Text
                                        style={
                                            styles.productName
                                        }
                                    >
                                        {proizvod.naziv}
                                    </Text>

                                    <Text
                                        style={
                                            styles.productSeller
                                        }
                                    >
                                        {proizvod.prodavac}
                                    </Text>

                                    <Text
                                        style={
                                            styles.productCategory
                                        }
                                    >
                                        {proizvod.kategorija}
                                    </Text>

                                    <Text
                                        style={
                                            styles.productPrice
                                        }
                                    >
                                        {proizvod.cena} RSD/
                                        {proizvod.jedinica}
                                    </Text>
                                </View>

                                <Text style={styles.arrow}>
                                    ›
                                </Text>
                            </Pressable>
                        )
                    )
                )}
            </ScrollView>

            {/* DONJA NAVIGACIJA */}
            <View style={styles.bottomNav}>
                <Pressable
                    style={styles.navItem}
                    onPress={() =>
                        router.replace("/kupac")
                    }
                >
                    <Text style={styles.navIcon}>
                        🏠
                    </Text>

                    <Text style={styles.navText}>
                        Početna
                    </Text>
                </Pressable>

                <Pressable style={styles.navItem}>
                    <Text style={styles.navIcon}>
                        🔎
                    </Text>

                    <Text style={styles.navActive}>
                        Pretraga
                    </Text>
                </Pressable>

                <Pressable
                    style={styles.navItem}
                    onPress={() =>
                        router.push("/korpa")
                    }
                >
                    <Text style={styles.navIcon}>
                        🛒
                    </Text>

                    <Text style={styles.navText}>
                        Korpa
                    </Text>
                </Pressable>

                <Pressable
                    style={styles.navItem}
                    onPress={() =>
                        router.push("/profil")
                    }
                >
                    <Text style={styles.navIcon}>
                        👤
                    </Text>

                    <Text style={styles.navText}>
                        Profil
                    </Text>
                </Pressable>
            </View>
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
        paddingBottom: 130,
    },

    brand: {
        color: "#6FAF4F",
        fontSize: 14,
        fontWeight: "700",
    },

    title: {
        fontSize: 30,
        fontWeight: "bold",
        marginTop: 8,
    },

    subtitle: {
        color: "#777777",
        fontSize: 14,
        lineHeight: 20,
        marginTop: 6,
        marginBottom: 22,
    },

    searchContainer: {
        backgroundColor: "#f5f5f5",
        borderRadius: 15,
        paddingHorizontal: 15,
        flexDirection: "row",
        alignItems: "center",
    },

    searchIcon: {
        fontSize: 17,
        marginRight: 9,
    },

    searchInput: {
        flex: 1,
        paddingVertical: 15,
        fontSize: 15,
    },

    clearText: {
        color: "#777777",
        fontSize: 16,
        padding: 5,
    },

    sectionTitle: {
        fontSize: 19,
        fontWeight: "bold",
        marginTop: 25,
        marginBottom: 13,
    },

    categoriesContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 9,
    },

    categoryButton: {
        backgroundColor: "#f5f5f5",
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 12,
    },

    categoryButtonActive: {
        backgroundColor: "#6FAF4F",
    },

    categoryText: {
        fontSize: 13,
        fontWeight: "600",
        color: "#555555",
    },

    categoryTextActive: {
        color: "#ffffff",
    },

    resultsHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },

    resultCount: {
        marginTop: 13,
        color: "#777777",
        fontWeight: "600",
    },

    productCard: {
        backgroundColor: "#f7f7f7",
        borderRadius: 17,
        padding: 14,
        marginBottom: 12,
        flexDirection: "row",
        alignItems: "center",
    },

    productEmojiContainer: {
        width: 70,
        height: 70,
        borderRadius: 15,
        backgroundColor: "#ffffff",
        alignItems: "center",
        justifyContent: "center",
    },

    productEmoji: {
        fontSize: 38,
    },

    productInfo: {
        flex: 1,
        marginLeft: 14,
    },

    productName: {
        fontSize: 16,
        fontWeight: "bold",
    },

    productSeller: {
        color: "#777777",
        fontSize: 12,
        marginTop: 3,
    },

    productCategory: {
        color: "#999999",
        fontSize: 11,
        marginTop: 3,
    },

    productPrice: {
        color: "#3D5A2A",
        fontSize: 14,
        fontWeight: "700",
        marginTop: 7,
    },

    arrow: {
        fontSize: 28,
        color: "#aaaaaa",
    },

    emptyContainer: {
        alignItems: "center",
        paddingVertical: 45,
    },

    emptyEmoji: {
        fontSize: 50,
    },

    emptyTitle: {
        fontSize: 19,
        fontWeight: "bold",
        marginTop: 12,
    },

    emptyText: {
        color: "#777777",
        textAlign: "center",
        marginTop: 6,
    },

    resetButton: {
        backgroundColor: "#6FAF4F",
        borderRadius: 11,
        paddingHorizontal: 20,
        paddingVertical: 11,
        marginTop: 17,
    },

    resetButtonText: {
        color: "#ffffff",
        fontWeight: "bold",
    },

    bottomNav: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#ffffff",
        borderTopWidth: 1,
        borderTopColor: "#eeeeee",
        flexDirection: "row",
        justifyContent: "space-around",
        paddingTop: 10,
        paddingBottom: 28,
    },

    navItem: {
        alignItems: "center",
        minWidth: 65,
    },

    navIcon: {
        fontSize: 21,
    },

    navText: {
        color: "#777777",
        fontSize: 11,
        marginTop: 4,
    },

    navActive: {
        color: "#3D5A2A",
        fontSize: 11,
        fontWeight: "bold",
        marginTop: 4,
    },
});