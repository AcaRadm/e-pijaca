import { useRouter } from "expo-router";
import {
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

export default function ProdavacIstorijaScreen() {
    const router = useRouter();

    const { porudzbine } = useOrders();
    const { profilProdavca } = useSeller();

    // Samo porudžbine trenutno ulogovanog prodavca
    const mojePorudzbine = porudzbine.filter(
        (porudzbina) =>
            porudzbina.prodavac === profilProdavca.naziv
    );

    // U istoriji prikazujemo samo završene, odbijene i otkazane
    const istorijaPorudzbina = mojePorudzbine.filter(
        (porudzbina) =>
            porudzbina.status === "zavrsena" ||
            porudzbina.status === "odbijena" ||
            porudzbina.status === "otkazana"
    );

    // Zarada se računa SAMO od završenih porudžbina
    const zavrsenePorudzbine = istorijaPorudzbina.filter(
        (porudzbina) =>
            porudzbina.status === "zavrsena"
    );

    const ukupnaZarada = zavrsenePorudzbine.reduce(
        (ukupno, porudzbina) =>
            ukupno + porudzbina.ukupnaCena,
        0
    );

    const brojOdbijenih = istorijaPorudzbina.filter(
        (porudzbina) =>
            porudzbina.status === "odbijena"
    ).length;

    const brojOtkazanih = istorijaPorudzbina.filter(
        (porudzbina) =>
            porudzbina.status === "otkazana"
    ).length;

    const getStatusInfo = (
        status: Porudzbina["status"]
    ) => {
        switch (status) {
            case "zavrsena":
                return {
                    tekst: "Završena",
                    emoji: "✅",
                    stil: styles.statusCompleted,
                };

            case "odbijena":
                return {
                    tekst: "Odbijena",
                    emoji: "🔴",
                    stil: styles.statusRejected,
                };

            case "otkazana":
                return {
                    tekst: "Otkazana",
                    emoji: "❌",
                    stil: styles.statusCancelled,
                };

            default:
                return {
                    tekst: "Nepoznat status",
                    emoji: "⚪",
                    stil: styles.statusDefault,
                };
        }
    };

    return (
        <View style={styles.screen}>
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                {/* HEADER */}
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
                            e-pijaca • Prodavac
                        </Text>

                        <Text style={styles.title}>
                            Istorija prodaje
                        </Text>
                    </View>
                </View>

                <Text style={styles.subtitle}>
                    Pregled završenih, odbijenih i otkazanih porudžbina.
                </Text>

                {/* ZARADA */}
                <View style={styles.earningsCard}>
                    <View>
                        <Text style={styles.earningsLabel}>
                            Ukupna zarada
                        </Text>

                        <Text style={styles.earningsInfo}>
                            Od završenih porudžbina
                        </Text>
                    </View>

                    <View style={styles.earningsRight}>
                        <Text style={styles.earningsEmoji}>
                            💰
                        </Text>

                        <Text style={styles.earningsAmount}>
                            {ukupnaZarada} RSD
                        </Text>
                    </View>
                </View>

                {/* STATISTIKA */}
                <View style={styles.statsRow}>
                    <View style={styles.statCard}>
                        <Text style={styles.statEmoji}>
                            ✅
                        </Text>

                        <Text style={styles.statNumber}>
                            {zavrsenePorudzbine.length}
                        </Text>

                        <Text style={styles.statLabel}>
                            Završene
                        </Text>
                    </View>

                    <View style={styles.statCard}>
                        <Text style={styles.statEmoji}>
                            🔴
                        </Text>

                        <Text style={styles.statNumber}>
                            {brojOdbijenih}
                        </Text>

                        <Text style={styles.statLabel}>
                            Odbijene
                        </Text>
                    </View>

                    <View style={styles.statCard}>
                        <Text style={styles.statEmoji}>
                            ❌
                        </Text>

                        <Text style={styles.statNumber}>
                            {brojOtkazanih}
                        </Text>

                        <Text style={styles.statLabel}>
                            Otkazane
                        </Text>
                    </View>
                </View>

                {/* NASLOV LISTE */}
                <Text style={styles.sectionTitle}>
                    Porudžbine
                </Text>

                {/* PRAZNA ISTORIJA */}
                {istorijaPorudzbina.length === 0 && (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyEmoji}>
                            📋
                        </Text>

                        <Text style={styles.emptyTitle}>
                            Nema istorije prodaje
                        </Text>

                        <Text style={styles.emptyText}>
                            Završene, odbijene i otkazane porudžbine
                            pojaviće se ovde.
                        </Text>
                    </View>
                )}

                {/* ISTORIJA */}
                {istorijaPorudzbina.map((porudzbina) => {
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
                            <Text style={styles.productsTitle}>
                                Proizvodi
                            </Text>

                            {porudzbina.proizvodi.map(
                                (proizvod) => (
                                    <View
                                        key={proizvod.id}
                                        style={styles.productRow}
                                    >
                                        <View style={styles.productLeft}>
                                            <Text style={styles.productEmoji}>
                                                {proizvod.emoji}
                                            </Text>

                                            <View style={styles.productInfo}>
                                                <Text style={styles.productName}>
                                                    {proizvod.naziv}
                                                </Text>

                                                <Text style={styles.productQuantity}>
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

                            {/* UKUPNO */}
                            <View style={styles.totalRow}>
                                <Text style={styles.totalLabel}>
                                    Ukupno
                                </Text>

                                <Text style={styles.totalPrice}>
                                    {porudzbina.ukupnaCena} RSD
                                </Text>
                            </View>
                        </View>
                    );
                })}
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

                <Pressable
                    style={styles.navItem}
                    onPress={() =>
                        router.push("/prodavac-porudzbine")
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
        borderRadius: 12,
        backgroundColor: "#f5f5f5",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 13,
    },

    backText: {
        fontSize: 32,
        lineHeight: 32,
        color: "#3D5A2A",
    },

    brand: {
        color: "#6FAF4F",
        fontSize: 13,
        fontWeight: "700",
    },

    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginTop: 3,
    },

    subtitle: {
        color: "#777777",
        fontSize: 13,
        lineHeight: 19,
        marginTop: 15,
        marginBottom: 20,
    },

    earningsCard: {
        backgroundColor: "#eef6e9",
        borderRadius: 18,
        padding: 18,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    earningsLabel: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#3D5A2A",
    },

    earningsInfo: {
        color: "#777777",
        fontSize: 11,
        marginTop: 4,
    },

    earningsRight: {
        alignItems: "flex-end",
    },

    earningsEmoji: {
        fontSize: 22,
    },

    earningsAmount: {
        color: "#3D5A2A",
        fontSize: 19,
        fontWeight: "bold",
        marginTop: 3,
    },

    statsRow: {
        flexDirection: "row",
        gap: 10,
        marginTop: 14,
    },

    statCard: {
        flex: 1,
        backgroundColor: "#f7f7f7",
        borderRadius: 15,
        paddingVertical: 14,
        alignItems: "center",
    },

    statEmoji: {
        fontSize: 20,
    },

    statNumber: {
        fontSize: 21,
        fontWeight: "bold",
        marginTop: 5,
    },

    statLabel: {
        color: "#777777",
        fontSize: 10,
        marginTop: 3,
    },

    sectionTitle: {
        fontSize: 20,
        fontWeight: "bold",
        marginTop: 30,
        marginBottom: 15,
    },

    emptyContainer: {
        backgroundColor: "#f7f7f7",
        borderRadius: 18,
        paddingVertical: 40,
        paddingHorizontal: 25,
        alignItems: "center",
    },

    emptyEmoji: {
        fontSize: 45,
    },

    emptyTitle: {
        fontSize: 17,
        fontWeight: "bold",
        marginTop: 12,
    },

    emptyText: {
        color: "#777777",
        fontSize: 12,
        textAlign: "center",
        lineHeight: 18,
        marginTop: 6,
    },

    orderCard: {
        backgroundColor: "#f7f7f7",
        borderRadius: 18,
        padding: 16,
        marginBottom: 16,
    },

    orderHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    orderNumber: {
        fontSize: 14,
        fontWeight: "bold",
    },

    date: {
        color: "#888888",
        fontSize: 10,
        marginTop: 3,
    },

    statusBadge: {
        paddingHorizontal: 9,
        paddingVertical: 6,
        borderRadius: 9,
    },

    statusCompleted: {
        backgroundColor: "#e8f5e2",
    },

    statusRejected: {
        backgroundColor: "#fdeaea",
    },

    statusCancelled: {
        backgroundColor: "#eeeeee",
    },

    statusDefault: {
        backgroundColor: "#ffffff",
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
        fontSize: 14,
        fontWeight: "bold",
        marginTop: 5,
    },

    customerInfo: {
        color: "#666666",
        fontSize: 11,
        marginTop: 5,
    },

    productsTitle: {
        fontSize: 13,
        fontWeight: "bold",
        marginTop: 17,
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
        fontSize: 26,
        marginRight: 10,
    },

    productInfo: {
        flex: 1,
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
        fontSize: 15,
        fontWeight: "bold",
    },

    totalPrice: {
        color: "#3D5A2A",
        fontSize: 18,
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
});