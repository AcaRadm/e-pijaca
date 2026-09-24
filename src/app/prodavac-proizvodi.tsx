import { useRouter } from "expo-router";
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { useProducts } from "../context/ProductContext";
import { useSeller } from "../context/SellerContext";

export default function ProdavacProizvodiScreen() {
    const router = useRouter();
    const { profilProdavca } = useSeller();

    const {
        proizvodi,
        promeniDostupnost,
        obrisiProizvod,
    } = useProducts();

    // Proizvodi trenutnog prodavca
    const mojiProizvodi = proizvodi.filter(
        (proizvod) =>
            proizvod.prodavac === profilProdavca.naziv
    );

    const potvrdiBrisanje = (
        id: number,
        naziv: string
    ) => {
        Alert.alert(
            "Obriši proizvod",
            `Da li sigurno želiš da obrišeš "${naziv}"?`,
            [
                {
                    text: "Odustani",
                    style: "cancel",
                },
                {
                    text: "Obriši",
                    style: "destructive",
                    onPress: () =>
                        obrisiProizvod(id),
                },
            ]
        );
    };

    return (
        <View style={styles.screen}>
            {/* HEADER */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.brand}>
                        e-pijaca • Prodavac
                    </Text>

                    <Text style={styles.title}>
                        Moji proizvodi
                    </Text>
                </View>

                <Pressable
                    style={styles.addSmallButton}
                    onPress={() =>
                        router.push("/dodaj-proizvod")
                    }
                >
                    <Text
                        style={styles.addSmallButtonText}
                    >
                        + Dodaj
                    </Text>
                </Pressable>
            </View>

            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <Text style={styles.count}>
                    {mojiProizvodi.length}{" "}
                    {mojiProizvodi.length === 1
                        ? "proizvod"
                        : "proizvoda"}
                </Text>

                {/* PRAZNA LISTA */}
                {mojiProizvodi.length === 0 && (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyEmoji}>
                            🥕
                        </Text>

                        <Text style={styles.emptyTitle}>
                            Nema proizvoda
                        </Text>

                        <Text style={styles.emptyText}>
                            Dodaj prvi proizvod koji želiš
                            da prodaješ.
                        </Text>
                    </View>
                )}

                {/* PROIZVODI */}
                {mojiProizvodi.map((proizvod) => (
                    <View
                        key={proizvod.id}
                        style={styles.productCard}
                    >
                        <View style={styles.productTop}>
                            <View
                                style={styles.emojiContainer}
                            >
                                <Text style={styles.emoji}>
                                    {proizvod.emoji}
                                </Text>
                            </View>

                            <View
                                style={styles.productInfo}
                            >
                                <Text
                                    style={styles.productName}
                                >
                                    {proizvod.naziv}
                                </Text>

                                <Text style={styles.category}>
                                    {proizvod.kategorija}
                                </Text>

                                <Text style={styles.price}>
                                    {proizvod.cena} RSD/
                                    {proizvod.jedinica}
                                </Text>

                                <Text
                                    style={
                                        proizvod.dostupno
                                            ? styles.available
                                            : styles.unavailable
                                    }
                                >
                                    {proizvod.dostupno
                                        ? "● Dostupno"
                                        : "● Nije dostupno"}
                                </Text>
                            </View>
                        </View>

                        {/* AKCIJE */}
                        <View style={styles.actions}>
                            <Pressable
                                style={
                                    styles.availabilityButton
                                }
                                onPress={() =>
                                    promeniDostupnost(
                                        proizvod.id
                                    )
                                }
                            >
                                <Text
                                    style={
                                        styles.availabilityButtonText
                                    }
                                >
                                    {proizvod.dostupno
                                        ? "Označi kao nedostupno"
                                        : "Označi kao dostupno"}
                                </Text>
                            </Pressable>

                            <Pressable
                                style={styles.editButton}
                                onPress={() =>
                                    router.push({
                                        pathname:
                                            "/izmeni-proizvod",
                                        params: {
                                            id: proizvod.id.toString(),
                                        },
                                    })
                                }
                            >
                                <Text
                                    style={styles.editButtonText}
                                >
                                    Izmeni
                                </Text>
                            </Pressable>
                        </View>

                        <Pressable
                            style={styles.deleteButton}
                            onPress={() =>
                                potvrdiBrisanje(
                                    proizvod.id,
                                    proizvod.naziv
                                )
                            }
                        >
                            <Text
                                style={styles.deleteButtonText}
                            >
                                Obriši proizvod
                            </Text>
                        </Pressable>
                    </View>
                ))}

                {/* DODAJ NOVI */}
                <Pressable
                    style={styles.bigAddButton}
                    onPress={() =>
                        router.push("/dodaj-proizvod")
                    }
                >
                    <Text style={styles.bigAddIcon}>
                        +
                    </Text>

                    <Text style={styles.bigAddTitle}>
                        Dodaj novi proizvod
                    </Text>

                    <Text
                        style={styles.bigAddSubtitle}
                    >
                        Dodaj proizvod koji želiš da
                        prodaješ
                    </Text>
                </Pressable>
            </ScrollView>

            {/* DONJA NAVIGACIJA */}
            <View style={styles.bottomNav}>
                <Pressable
                    style={styles.navItem}
                    onPress={() =>
                        router.replace("/prodavac")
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
                        🥕
                    </Text>

                    <Text style={styles.navActive}>
                        Proizvodi
                    </Text>
                </Pressable>

                <Pressable
                    style={styles.navItem}
                    onPress={() =>
                        router.push(
                            "/prodavac-porudzbine"
                        )
                    }
                >
                    <Text style={styles.navIcon}>
                        📦
                    </Text>

                    <Text style={styles.navText}>
                        Porudžbine
                    </Text>
                </Pressable>

                <Pressable
                    style={styles.navItem}
                    onPress={() =>
                        router.push("/prodavac-profil")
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

    header: {
        paddingTop: 60,
        paddingHorizontal: 20,
        paddingBottom: 15,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-end",
    },

    brand: {
        color: "#6FAF4F",
        fontSize: 13,
        fontWeight: "700",
        marginBottom: 5,
    },

    title: {
        fontSize: 29,
        fontWeight: "bold",
    },

    addSmallButton: {
        backgroundColor: "#6FAF4F",
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 11,
    },

    addSmallButtonText: {
        color: "#ffffff",
        fontWeight: "bold",
    },

    content: {
        paddingHorizontal: 20,
        paddingBottom: 130,
    },

    count: {
        color: "#777777",
        marginBottom: 15,
    },

    emptyContainer: {
        alignItems: "center",
        paddingVertical: 50,
    },

    emptyEmoji: {
        fontSize: 60,
    },

    emptyTitle: {
        fontSize: 20,
        fontWeight: "bold",
        marginTop: 15,
    },

    emptyText: {
        color: "#777777",
        textAlign: "center",
        marginTop: 7,
    },

    productCard: {
        backgroundColor: "#f7f7f7",
        borderRadius: 18,
        padding: 15,
        marginBottom: 14,
    },

    productTop: {
        flexDirection: "row",
        alignItems: "center",
    },

    emojiContainer: {
        width: 70,
        height: 70,
        borderRadius: 16,
        backgroundColor: "#ffffff",
        alignItems: "center",
        justifyContent: "center",
    },

    emoji: {
        fontSize: 38,
    },

    productInfo: {
        flex: 1,
        marginLeft: 14,
    },

    productName: {
        fontSize: 17,
        fontWeight: "bold",
    },

    category: {
        color: "#888888",
        fontSize: 11,
        marginTop: 3,
    },

    price: {
        fontSize: 14,
        marginTop: 5,
    },

    available: {
        color: "#57933b",
        fontSize: 12,
        marginTop: 7,
        fontWeight: "600",
    },

    unavailable: {
        color: "#d9534f",
        fontSize: 12,
        marginTop: 7,
        fontWeight: "600",
    },

    actions: {
        flexDirection: "row",
        gap: 10,
        marginTop: 15,
    },

    availabilityButton: {
        flex: 1,
        backgroundColor: "#ffffff",
        borderRadius: 10,
        paddingVertical: 11,
        paddingHorizontal: 5,
        alignItems: "center",
        justifyContent: "center",
    },

    availabilityButtonText: {
        fontSize: 11,
        fontWeight: "600",
        color: "#555555",
        textAlign: "center",
    },

    editButton: {
        paddingHorizontal: 22,
        paddingVertical: 11,
        borderRadius: 10,
        backgroundColor: "#eaf4e3",
        alignItems: "center",
        justifyContent: "center",
    },

    editButtonText: {
        color: "#3D5A2A",
        fontWeight: "bold",
        fontSize: 13,
    },

    deleteButton: {
        marginTop: 13,
        alignSelf: "flex-start",
    },

    deleteButtonText: {
        color: "#d9534f",
        fontSize: 12,
        fontWeight: "600",
    },

    bigAddButton: {
        borderWidth: 2,
        borderStyle: "dashed",
        borderColor: "#6FAF4F",
        borderRadius: 18,
        padding: 25,
        alignItems: "center",
        marginTop: 5,
    },

    bigAddIcon: {
        fontSize: 35,
        color: "#6FAF4F",
        fontWeight: "300",
    },

    bigAddTitle: {
        fontSize: 16,
        fontWeight: "bold",
        marginTop: 5,
    },

    bigAddSubtitle: {
        fontSize: 12,
        color: "#777777",
        marginTop: 5,
        textAlign: "center",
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