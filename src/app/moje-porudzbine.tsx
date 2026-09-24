import { useRouter } from "expo-router";
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import {
    type Porudzbina,
    useOrders,
} from "../context/OrderContext";

export default function MojePorudzbineScreen() {
    const router = useRouter();

    const {
        porudzbine,
        otkaziPorudzbinu,
    } = useOrders();

    const getStatusInfo = (
        status: Porudzbina["status"]
    ) => {
        switch (status) {
            case "na_cekanju":
                return {
                    tekst: "Na čekanju",
                    emoji: "🟡",
                    opis: "Prodavac još nije potvrdio porudžbinu.",
                    stil: styles.statusWaiting,
                };

            case "prihvacena":
                return {
                    tekst: "Prihvaćena",
                    emoji: "🟢",
                    opis: "Prodavac je prihvatio tvoju porudžbinu.",
                    stil: styles.statusAccepted,
                };

            case "u_pripremi":
                return {
                    tekst: "U pripremi",
                    emoji: "👨‍🌾",
                    opis: "Prodavac trenutno priprema tvoju porudžbinu.",
                    stil: styles.statusPreparing,
                };

            case "spremna":
                return {
                    tekst: "Spremna",
                    emoji: "📦",
                    opis: "Tvoja porudžbina je spremna.",
                    stil: styles.statusReady,
                };

            case "zavrsena":
                return {
                    tekst: "Završena",
                    emoji: "✅",
                    opis: "Porudžbina je uspešno završena.",
                    stil: styles.statusCompleted,
                };

            case "odbijena":
                return {
                    tekst: "Odbijena",
                    emoji: "🔴",
                    opis: "Prodavac je odbio ovu porudžbinu.",
                    stil: styles.statusRejected,
                };

            case "otkazana":
                return {
                    tekst: "Otkazana",
                    emoji: "⚫",
                    opis: "Otkazao/la si ovu porudžbinu.",
                    stil: styles.statusCancelled,
                };

            default:
                return {
                    tekst: "Nepoznat status",
                    emoji: "⚪",
                    opis: "",
                    stil: styles.statusWaiting,
                };
        }
    };

    const potvrdiOtkazivanje = (
        porudzbinaId: number
    ) => {
        Alert.alert(
            "Otkaži porudžbinu",
            "Da li sigurno želiš da otkažeš ovu porudžbinu?",
            [
                {
                    text: "Ne",
                    style: "cancel",
                },
                {
                    text: "Da, otkaži",
                    style: "destructive",
                    onPress: () =>
                        otkaziPorudzbinu(
                            porudzbinaId
                        ),
                },
            ]
        );
    };

    return (
        <View style={styles.screen}>
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                {/* GORNJI DEO */}
                <View style={styles.header}>
                    <Pressable
                        style={styles.backButton}
                        onPress={() => router.back()}
                    >
                        <Text style={styles.backText}>
                            ‹
                        </Text>
                    </Pressable>

                    <View>
                        <Text style={styles.brand}>
                            e-pijaca
                        </Text>

                        <Text style={styles.title}>
                            Moje porudžbine
                        </Text>
                    </View>
                </View>

                <Text style={styles.subtitle}>
                    Ovde možeš da pratiš status svojih porudžbina.
                </Text>

                {/* NEMA PORUDŽBINA */}
                {porudzbine.length === 0 && (
                    <View style={styles.empty}>
                        <Text style={styles.emptyEmoji}>
                            🛒
                        </Text>

                        <Text style={styles.emptyTitle}>
                            Još nemaš porudžbine
                        </Text>

                        <Text style={styles.emptyText}>
                            Kada poručiš proizvode, tvoje porudžbine
                            će se pojaviti ovde.
                        </Text>

                        <Pressable
                            style={styles.shopButton}
                            onPress={() =>
                                router.replace("/kupac")
                            }
                        >
                            <Text style={styles.shopButtonText}>
                                Idi na pijacu
                            </Text>
                        </Pressable>
                    </View>
                )}

                {/* PORUDŽBINE */}
                {porudzbine.map((porudzbina) => {
                    const statusInfo = getStatusInfo(
                        porudzbina.status
                    );

                    return (
                        <View
                            key={porudzbina.id}
                            style={styles.orderCard}
                        >
                            {/* HEADER PORUDŽBINE */}
                            <View style={styles.orderHeader}>
                                <View>
                                    <Text style={styles.orderNumber}>
                                        Porudžbina #
                                        {porudzbina.id
                                            .toString()
                                            .slice(-6)}
                                    </Text>

                                    <Text style={styles.date}>
                                        {porudzbina.datum}
                                    </Text>
                                </View>

                                <View
                                    style={[
                                        styles.statusBadge,
                                        statusInfo.stil,
                                    ]}
                                >
                                    <Text style={styles.statusText}>
                                        {statusInfo.emoji}{" "}
                                        {statusInfo.tekst}
                                    </Text>
                                </View>
                            </View>

                            {/* STATUS INFO */}
                            <View style={styles.statusInfo}>
                                <Text style={styles.statusInfoText}>
                                    {statusInfo.opis}
                                </Text>
                            </View>

                            {/* PRODAVAC */}
                            <View style={styles.sellerBox}>
                                <Text style={styles.smallLabel}>
                                    PRODAVAC
                                </Text>

                                <Text style={styles.sellerName}>
                                    👨‍🌾 {porudzbina.prodavac}
                                </Text>
                            </View>

                            {/* PROIZVODI */}
                            <Text style={styles.sectionTitle}>
                                Proizvodi
                            </Text>

                            {porudzbina.proizvodi.map(
                                (proizvod) => (
                                    <View
                                        key={proizvod.id}
                                        style={styles.productRow}
                                    >
                                        <View style={styles.productLeft}>
                                            <View
                                                style={
                                                    styles.productEmojiBox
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

                                            <View style={styles.productInfo}>
                                                <Text
                                                    style={
                                                        styles.productName
                                                    }
                                                >
                                                    {proizvod.naziv}
                                                </Text>

                                                <Text
                                                    style={
                                                        styles.productQuantity
                                                    }
                                                >
                                                    {proizvod.kolicina} ×{" "}
                                                    {proizvod.cena} RSD/
                                                    {proizvod.jedinica}
                                                </Text>
                                            </View>
                                        </View>

                                        <Text style={styles.productPrice}>
                                            {proizvod.cena *
                                                proizvod.kolicina}{" "}
                                            RSD
                                        </Text>
                                    </View>
                                )
                            )}

                            {/* DOSTAVA */}
                            <View style={styles.infoBox}>
                                <Text style={styles.smallLabel}>
                                    DOSTAVA
                                </Text>

                                <Text style={styles.infoText}>
                                    📍 {porudzbina.adresa}
                                </Text>
                            </View>

                            {/* PLAĆANJE */}
                            <View style={styles.paymentRow}>
                                <Text style={styles.paymentLabel}>
                                    Plaćanje
                                </Text>

                                <Text style={styles.paymentValue}>
                                    {porudzbina.placanje ===
                                        "pouzecem"
                                        ? "💵 Pouzećem"
                                        : porudzbina.placanje}
                                </Text>
                            </View>

                            {/* UKUPNO */}
                            <View style={styles.totalRow}>
                                <Text style={styles.totalLabel}>
                                    Ukupno
                                </Text>

                                <Text style={styles.totalPrice}>
                                    {porudzbina.ukupnaCena} RSD
                                </Text>
                            </View>

                            {/* OTKAZIVANJE */}
                            {porudzbina.status ===
                                "na_cekanju" && (
                                    <Pressable
                                        style={styles.cancelButton}
                                        onPress={() =>
                                            potvrdiOtkazivanje(
                                                porudzbina.id
                                            )
                                        }
                                    >
                                        <Text
                                            style={
                                                styles.cancelButtonText
                                            }
                                        >
                                            Otkaži porudžbinu
                                        </Text>
                                    </Pressable>
                                )}

                            {/* ZAVRŠENA */}
                            {porudzbina.status ===
                                "zavrsena" && (
                                    <View style={styles.completedBox}>
                                        <Text
                                            style={
                                                styles.completedText
                                            }
                                        >
                                            ✅ Hvala na kupovini!
                                        </Text>
                                    </View>
                                )}

                            {/* ODBIJENA */}
                            {porudzbina.status ===
                                "odbijena" && (
                                    <View style={styles.rejectedBox}>
                                        <Text
                                            style={
                                                styles.rejectedText
                                            }
                                        >
                                            Ova porudžbina nije prihvaćena.
                                        </Text>
                                    </View>
                                )}

                            {/* OTKAZANA */}
                            {porudzbina.status ===
                                "otkazana" && (
                                    <View style={styles.cancelledBox}>
                                        <Text
                                            style={
                                                styles.cancelledText
                                            }
                                        >
                                            Otkazao/la si ovu porudžbinu.
                                        </Text>
                                    </View>
                                )}
                        </View>
                    );
                })}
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

                <Pressable
                    style={styles.navItem}
                    onPress={() =>
                        router.push("/pretraga")
                    }
                >
                    <Text style={styles.navIcon}>
                        🔍
                    </Text>

                    <Text style={styles.navText}>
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

                    <Text style={styles.navActive}>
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

    header: {
        flexDirection: "row",
        alignItems: "center",
    },

    backButton: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: "#f5f5f5",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 13,
    },

    backText: {
        fontSize: 32,
        lineHeight: 34,
        color: "#3D5A2A",
    },

    brand: {
        color: "#6FAF4F",
        fontSize: 13,
        fontWeight: "700",
    },

    title: {
        fontSize: 27,
        fontWeight: "bold",
    },

    subtitle: {
        color: "#777777",
        fontSize: 13,
        marginTop: 17,
        marginBottom: 22,
    },

    empty: {
        alignItems: "center",
        paddingTop: 60,
        paddingHorizontal: 20,
    },

    emptyEmoji: {
        fontSize: 55,
    },

    emptyTitle: {
        fontSize: 20,
        fontWeight: "bold",
        marginTop: 15,
    },

    emptyText: {
        color: "#777777",
        textAlign: "center",
        lineHeight: 20,
        marginTop: 7,
    },

    shopButton: {
        backgroundColor: "#6FAF4F",
        paddingHorizontal: 25,
        paddingVertical: 13,
        borderRadius: 12,
        marginTop: 20,
    },

    shopButtonText: {
        color: "#ffffff",
        fontWeight: "bold",
    },

    orderCard: {
        backgroundColor: "#f7f7f7",
        borderRadius: 18,
        padding: 16,
        marginBottom: 17,
    },

    orderHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: 8,
    },

    orderNumber: {
        fontSize: 15,
        fontWeight: "bold",
    },

    date: {
        color: "#888888",
        fontSize: 10,
        marginTop: 4,
    },

    statusBadge: {
        paddingHorizontal: 9,
        paddingVertical: 6,
        borderRadius: 10,
    },

    statusText: {
        fontSize: 10,
        fontWeight: "700",
    },

    statusWaiting: {
        backgroundColor: "#fff4cc",
    },

    statusAccepted: {
        backgroundColor: "#e6f5df",
    },

    statusPreparing: {
        backgroundColor: "#e8f1ff",
    },

    statusReady: {
        backgroundColor: "#eee8ff",
    },

    statusCompleted: {
        backgroundColor: "#dff2e0",
    },

    statusRejected: {
        backgroundColor: "#fde3e3",
    },

    statusCancelled: {
        backgroundColor: "#e8e8e8",
    },

    statusInfo: {
        backgroundColor: "#ffffff",
        borderRadius: 11,
        padding: 11,
        marginTop: 13,
    },

    statusInfoText: {
        color: "#666666",
        fontSize: 11,
        lineHeight: 16,
    },

    sellerBox: {
        marginTop: 15,
    },

    smallLabel: {
        color: "#999999",
        fontSize: 9,
        fontWeight: "700",
    },

    sellerName: {
        fontSize: 14,
        fontWeight: "600",
        marginTop: 5,
    },

    sectionTitle: {
        fontSize: 13,
        fontWeight: "bold",
        marginTop: 18,
        marginBottom: 10,
    },

    productRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 10,
    },

    productLeft: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },

    productEmojiBox: {
        width: 43,
        height: 43,
        borderRadius: 11,
        backgroundColor: "#ffffff",
        alignItems: "center",
        justifyContent: "center",
    },

    productEmoji: {
        fontSize: 24,
    },

    productInfo: {
        marginLeft: 10,
        flex: 1,
    },

    productName: {
        fontSize: 13,
        fontWeight: "600",
    },

    productQuantity: {
        color: "#777777",
        fontSize: 10,
        marginTop: 3,
    },

    productPrice: {
        fontSize: 12,
        fontWeight: "700",
    },

    infoBox: {
        backgroundColor: "#ffffff",
        borderRadius: 11,
        padding: 11,
        marginTop: 8,
    },

    infoText: {
        color: "#555555",
        fontSize: 12,
        marginTop: 5,
    },

    paymentRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 16,
    },

    paymentLabel: {
        color: "#777777",
        fontSize: 12,
    },

    paymentValue: {
        fontSize: 12,
        fontWeight: "600",
    },

    totalRow: {
        borderTopWidth: 1,
        borderTopColor: "#dddddd",
        marginTop: 13,
        paddingTop: 13,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    totalLabel: {
        fontSize: 15,
        fontWeight: "bold",
    },

    totalPrice: {
        color: "#3D5A2A",
        fontSize: 19,
        fontWeight: "bold",
    },

    cancelButton: {
        borderWidth: 1,
        borderColor: "#c0392b",
        borderRadius: 12,
        paddingVertical: 12,
        alignItems: "center",
        marginTop: 15,
    },

    cancelButtonText: {
        color: "#c0392b",
        fontSize: 13,
        fontWeight: "700",
    },

    completedBox: {
        backgroundColor: "#e5f3df",
        borderRadius: 10,
        padding: 11,
        marginTop: 14,
        alignItems: "center",
    },

    completedText: {
        color: "#3D5A2A",
        fontSize: 12,
        fontWeight: "700",
    },

    rejectedBox: {
        backgroundColor: "#fde8e8",
        borderRadius: 10,
        padding: 11,
        marginTop: 14,
        alignItems: "center",
    },

    rejectedText: {
        color: "#b94040",
        fontSize: 12,
        fontWeight: "600",
    },

    cancelledBox: {
        backgroundColor: "#eeeeee",
        borderRadius: 10,
        padding: 11,
        marginTop: 14,
        alignItems: "center",
    },

    cancelledText: {
        color: "#666666",
        fontSize: 12,
        fontWeight: "600",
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