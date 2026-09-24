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
import { useSeller } from "../context/SellerContext";

export default function ProdavacPorudzbineScreen() {
    const router = useRouter();
    const { profilProdavca } = useSeller();

    const {
        porudzbine,
        prihvatiPorudzbinu,
        odbijPorudzbinu,
        zapocniPripremu,
        oznaciKaoSpremnu,
        zavrsiPorudzbinu,
    } = useOrders();

    // Samo porudžbine trenutno ulogovanog prodavca
    const mojePorudzbine = porudzbine.filter(
        (porudzbina) =>
            porudzbina.prodavac === profilProdavca.naziv
    );

    // Završene ne prikazujemo u aktivnim porudžbinama
    const aktivnePorudzbine = mojePorudzbine.filter(
        (porudzbina) =>
            porudzbina.status !== "zavrsena" &&
            porudzbina.status !== "odbijena" &&
            porudzbina.status !== "otkazana"
    );

    const brojNovih = mojePorudzbine.filter(
        (porudzbina) =>
            porudzbina.status === "na_cekanju"
    ).length;

    const getStatusInfo = (
        status: Porudzbina["status"]
    ) => {
        switch (status) {
            case "na_cekanju":
                return {
                    tekst: "Na čekanju",
                    emoji: "🟡",
                };

            case "prihvacena":
                return {
                    tekst: "Prihvaćena",
                    emoji: "🟢",
                };

            case "u_pripremi":
                return {
                    tekst: "U pripremi",
                    emoji: "👨‍🌾",
                };

            case "spremna":
                return {
                    tekst: "Spremna",
                    emoji: "📦",
                };

            case "zavrsena":
                return {
                    tekst: "Završena",
                    emoji: "✅",
                };

            case "odbijena":
                return {
                    tekst: "Odbijena",
                    emoji: "🔴",
                };

            default:
                return {
                    tekst: "Nepoznat status",
                    emoji: "⚪",
                };
        }
    };

    const potvrdiPrihvatanje = (id: number) => {
        Alert.alert(
            "Prihvati porudžbinu",
            "Da li želiš da prihvatiš ovu porudžbinu?",
            [
                {
                    text: "Odustani",
                    style: "cancel",
                },
                {
                    text: "Prihvati",
                    onPress: () =>
                        prihvatiPorudzbinu(id),
                },
            ]
        );
    };

    const potvrdiOdbijanje = (id: number) => {
        Alert.alert(
            "Odbij porudžbinu",
            "Da li sigurno želiš da odbiješ ovu porudžbinu?",
            [
                {
                    text: "Odustani",
                    style: "cancel",
                },
                {
                    text: "Odbij",
                    style: "destructive",
                    onPress: () =>
                        odbijPorudzbinu(id),
                },
            ]
        );
    };

    const potvrdiZavrsetak = (id: number) => {
        Alert.alert(
            "Završi porudžbinu",
            "Potvrdi da je porudžbina uspešno završena.",
            [
                {
                    text: "Odustani",
                    style: "cancel",
                },
                {
                    text: "Završi",
                    onPress: () =>
                        zavrsiPorudzbinu(id),
                },
            ]
        );
    };

    const renderAkcije = (
        porudzbina: Porudzbina
    ) => {
        // NOVA PORUDŽBINA
        if (porudzbina.status === "na_cekanju") {
            return (
                <View style={styles.actions}>
                    <Pressable
                        style={styles.rejectButton}
                        onPress={() =>
                            potvrdiOdbijanje(porudzbina.id)
                        }
                    >
                        <Text style={styles.rejectText}>
                            Odbij
                        </Text>
                    </Pressable>

                    <Pressable
                        style={styles.acceptButton}
                        onPress={() =>
                            potvrdiPrihvatanje(porudzbina.id)
                        }
                    >
                        <Text style={styles.acceptText}>
                            Prihvati
                        </Text>
                    </Pressable>
                </View>
            );
        }

        // PRIHVAĆENA
        if (porudzbina.status === "prihvacena") {
            return (
                <Pressable
                    style={styles.mainButton}
                    onPress={() =>
                        zapocniPripremu(porudzbina.id)
                    }
                >
                    <Text style={styles.mainButtonText}>
                        👨‍🌾 Započni pripremu
                    </Text>
                </Pressable>
            );
        }

        // U PRIPREMI
        if (porudzbina.status === "u_pripremi") {
            return (
                <Pressable
                    style={styles.mainButton}
                    onPress={() =>
                        oznaciKaoSpremnu(porudzbina.id)
                    }
                >
                    <Text style={styles.mainButtonText}>
                        📦 Označi kao spremno
                    </Text>
                </Pressable>
            );
        }

        // SPREMNA
        if (porudzbina.status === "spremna") {
            return (
                <Pressable
                    style={styles.finishButton}
                    onPress={() =>
                        potvrdiZavrsetak(porudzbina.id)
                    }
                >
                    <Text style={styles.finishButtonText}>
                        ✅ Završi porudžbinu
                    </Text>
                </Pressable>
            );
        }

        return null;
    };

    return (
        <View style={styles.screen}>
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <Text style={styles.brand}>
                    e-pijaca • Prodavac
                </Text>

                <Text style={styles.title}>
                    Porudžbine
                </Text>

                <Text style={styles.subtitle}>
                    Upravljaj porudžbinama od prijema do
                    završetka.
                </Text>

                {/* STATISTIKA */}
                <View style={styles.statsRow}>
                    <View style={styles.statCard}>
                        <Text style={styles.statNumber}>
                            {brojNovih}
                        </Text>

                        <Text style={styles.statLabel}>
                            Nove
                        </Text>
                    </View>

                    <View style={styles.statCard}>
                        <Text style={styles.statNumber}>
                            {aktivnePorudzbine.length}
                        </Text>

                        <Text style={styles.statLabel}>
                            Aktivne
                        </Text>
                    </View>

                    <View style={styles.statCard}>
                        <Text style={styles.statNumber}>
                            {
                                mojePorudzbine.filter(
                                    (porudzbina) =>
                                        porudzbina.status === "zavrsena"
                                ).length
                            }
                        </Text>

                        <Text style={styles.statLabel}>
                            Završene
                        </Text>
                    </View>
                </View>

                {/* NEMA AKTIVNIH */}
                {aktivnePorudzbine.length === 0 && (
                    <View style={styles.empty}>
                        <Text style={styles.emptyEmoji}>
                            📦
                        </Text>

                        <Text style={styles.emptyTitle}>
                            Nema aktivnih porudžbina
                        </Text>

                        <Text style={styles.emptyText}>
                            Nove porudžbine kupaca pojaviće se
                            ovde.
                        </Text>
                    </View>
                )}

                {/* PORUDŽBINE */}
                {aktivnePorudzbine.map((porudzbina) => {
                    const statusInfo = getStatusInfo(
                        porudzbina.status
                    );

                    return (
                        <View
                            key={porudzbina.id}
                            style={styles.orderCard}
                        >
                            {/* HEADER */}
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

                                <View style={styles.statusBadge}>
                                    <Text style={styles.statusText}>
                                        {statusInfo.emoji}{" "}
                                        {statusInfo.tekst}
                                    </Text>
                                </View>
                            </View>

                            {/* KUPAC */}
                            <View style={styles.customerBox}>
                                <Text style={styles.smallLabel}>
                                    KUPAC
                                </Text>

                                <Text style={styles.customerName}>
                                    {porudzbina.ime}
                                </Text>

                                <Text style={styles.customerInfo}>
                                    📞 {porudzbina.telefon}
                                </Text>

                                <Text style={styles.customerInfo}>
                                    📍 {porudzbina.adresa}
                                </Text>
                            </View>

                            {/* PROIZVODI */}
                            <Text style={styles.sectionLabel}>
                                Proizvodi
                            </Text>

                            {porudzbina.proizvodi.map(
                                (proizvod) => (
                                    <View
                                        key={proizvod.id}
                                        style={styles.productRow}
                                    >
                                        <View style={styles.productLeft}>
                                            <Text
                                                style={styles.productEmoji}
                                            >
                                                {proizvod.emoji}
                                            </Text>

                                            <View>
                                                <Text
                                                    style={styles.productName}
                                                >
                                                    {proizvod.naziv}
                                                </Text>

                                                <Text
                                                    style={
                                                        styles.productQuantity
                                                    }
                                                >
                                                    {proizvod.kolicina} ×{" "}
                                                    {proizvod.cena} RSD
                                                </Text>
                                            </View>
                                        </View>

                                        <Text style={styles.productTotal}>
                                            {proizvod.cena *
                                                proizvod.kolicina}{" "}
                                            RSD
                                        </Text>
                                    </View>
                                )
                            )}

                            {/* NAPOMENA */}
                            {porudzbina.napomena ? (
                                <View style={styles.noteBox}>
                                    <Text style={styles.smallLabel}>
                                        NAPOMENA KUPCA
                                    </Text>

                                    <Text style={styles.noteText}>
                                        {porudzbina.napomena}
                                    </Text>
                                </View>
                            ) : null}

                            {/* PLAĆANJE */}
                            <View style={styles.paymentRow}>
                                <Text style={styles.paymentLabel}>
                                    Plaćanje
                                </Text>

                                <Text style={styles.paymentValue}>
                                    {porudzbina.placanje ===
                                        "pouzecem"
                                        ? "Pouzećem"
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

                            {/* DUGME ZAVISI OD STATUSA */}
                            {renderAkcije(porudzbina)}
                        </View>
                    );
                })}

                {/* ZAVRŠENE PORUDŽBINE */}
                {mojePorudzbine.some(
                    (porudzbina) =>
                        porudzbina.status === "zavrsena"
                ) && (
                        <>
                            <Text style={styles.historyTitle}>
                                Završene porudžbine
                            </Text>

                            {mojePorudzbine
                                .filter(
                                    (porudzbina) =>
                                        porudzbina.status === "zavrsena"
                                )
                                .map((porudzbina) => (
                                    <View
                                        key={porudzbina.id}
                                        style={styles.completedCard}
                                    >
                                        <View>
                                            <Text
                                                style={styles.completedTitle}
                                            >
                                                ✅ Porudžbina #
                                                {porudzbina.id
                                                    .toString()
                                                    .slice(-6)}
                                            </Text>

                                            <Text
                                                style={styles.completedBuyer}
                                            >
                                                {porudzbina.ime}
                                            </Text>
                                        </View>

                                        <Text
                                            style={styles.completedPrice}
                                        >
                                            {porudzbina.ukupnaCena} RSD
                                        </Text>
                                    </View>
                                ))}
                        </>
                    )}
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

                <Pressable
                    style={styles.navItem}
                    onPress={() =>
                        router.push("/prodavac-proizvodi")
                    }
                >
                    <Text style={styles.navIcon}>
                        🥕
                    </Text>

                    <Text style={styles.navText}>
                        Proizvodi
                    </Text>
                </Pressable>

                <Pressable style={styles.navItem}>
                    <Text style={styles.navIcon}>
                        📦
                    </Text>

                    <Text style={styles.navActive}>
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
        marginBottom: 20,
    },

    statsRow: {
        flexDirection: "row",
        gap: 10,
        marginBottom: 20,
    },

    statCard: {
        flex: 1,
        backgroundColor: "#f5f7f3",
        borderRadius: 15,
        padding: 14,
        alignItems: "center",
    },

    statNumber: {
        fontSize: 23,
        fontWeight: "bold",
        color: "#3D5A2A",
    },

    statLabel: {
        color: "#777777",
        fontSize: 11,
        marginTop: 3,
    },

    empty: {
        alignItems: "center",
        paddingVertical: 50,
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

    orderCard: {
        backgroundColor: "#f7f7f7",
        borderRadius: 18,
        padding: 16,
        marginBottom: 17,
    },

    orderHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    orderNumber: {
        fontSize: 15,
        fontWeight: "bold",
    },

    date: {
        color: "#888888",
        fontSize: 10,
        marginTop: 3,
    },

    statusBadge: {
        backgroundColor: "#ffffff",
        paddingHorizontal: 9,
        paddingVertical: 6,
        borderRadius: 9,
    },

    statusText: {
        fontSize: 10,
        fontWeight: "700",
    },

    customerBox: {
        backgroundColor: "#ffffff",
        borderRadius: 13,
        padding: 13,
        marginTop: 15,
    },

    smallLabel: {
        color: "#999999",
        fontSize: 9,
        fontWeight: "700",
    },

    customerName: {
        fontSize: 15,
        fontWeight: "bold",
        marginTop: 5,
    },

    customerInfo: {
        color: "#666666",
        fontSize: 12,
        marginTop: 5,
    },

    sectionLabel: {
        fontSize: 13,
        fontWeight: "bold",
        marginTop: 18,
        marginBottom: 10,
    },

    productRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 11,
    },

    productLeft: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },

    productEmoji: {
        fontSize: 27,
        marginRight: 10,
    },

    productName: {
        fontSize: 13,
        fontWeight: "600",
    },

    productQuantity: {
        color: "#777777",
        fontSize: 11,
        marginTop: 2,
    },

    productTotal: {
        fontSize: 12,
        fontWeight: "700",
    },

    noteBox: {
        backgroundColor: "#ffffff",
        borderRadius: 12,
        padding: 12,
        marginTop: 10,
    },

    noteText: {
        color: "#555555",
        fontSize: 12,
        lineHeight: 18,
        marginTop: 5,
    },

    paymentRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 18,
    },

    paymentLabel: {
        color: "#777777",
        fontSize: 13,
    },

    paymentValue: {
        fontSize: 13,
        fontWeight: "600",
    },

    totalRow: {
        borderTopWidth: 1,
        borderTopColor: "#dddddd",
        marginTop: 14,
        paddingTop: 14,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    totalLabel: {
        fontSize: 16,
        fontWeight: "bold",
    },

    totalPrice: {
        color: "#3D5A2A",
        fontSize: 20,
        fontWeight: "bold",
    },

    actions: {
        flexDirection: "row",
        gap: 10,
        marginTop: 17,
    },

    rejectButton: {
        flex: 1,
        borderWidth: 1,
        borderColor: "#d9534f",
        borderRadius: 12,
        paddingVertical: 13,
        alignItems: "center",
    },

    rejectText: {
        color: "#d9534f",
        fontWeight: "bold",
    },

    acceptButton: {
        flex: 1,
        backgroundColor: "#6FAF4F",
        borderRadius: 12,
        paddingVertical: 13,
        alignItems: "center",
    },

    acceptText: {
        color: "#ffffff",
        fontWeight: "bold",
    },

    mainButton: {
        backgroundColor: "#6FAF4F",
        borderRadius: 12,
        paddingVertical: 14,
        alignItems: "center",
        marginTop: 17,
    },

    mainButtonText: {
        color: "#ffffff",
        fontWeight: "bold",
        fontSize: 14,
    },

    finishButton: {
        backgroundColor: "#3D5A2A",
        borderRadius: 12,
        paddingVertical: 14,
        alignItems: "center",
        marginTop: 17,
    },

    finishButtonText: {
        color: "#ffffff",
        fontWeight: "bold",
        fontSize: 14,
    },

    historyTitle: {
        fontSize: 19,
        fontWeight: "bold",
        marginTop: 25,
        marginBottom: 12,
    },

    completedCard: {
        backgroundColor: "#f3f8f0",
        borderRadius: 14,
        padding: 15,
        marginBottom: 10,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    completedTitle: {
        fontSize: 13,
        fontWeight: "bold",
    },

    completedBuyer: {
        color: "#777777",
        fontSize: 11,
        marginTop: 3,
    },

    completedPrice: {
        color: "#3D5A2A",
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