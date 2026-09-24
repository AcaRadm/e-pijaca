import { useRouter } from "expo-router";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { useOrders } from "../context/OrderContext";
import { useProducts } from "../context/ProductContext";
import { useSeller } from "../context/SellerContext";

export default function ProdavacScreen() {
    const router = useRouter();

    const { profilProdavca } = useSeller();
    const { porudzbine } = useOrders();
    const { proizvodi } = useProducts();

    // SAMO PROIZVODI OVOG PRODAVCA
    const mojiProizvodi = proizvodi.filter(
        (proizvod) =>
            proizvod.prodavac === profilProdavca.naziv
    );

    // SAMO PORUDŽBINE OVOG PRODAVCA
    const mojePorudzbine = porudzbine.filter(
        (porudzbina) =>
            porudzbina.prodavac === profilProdavca.naziv
    );

    // NOVE PORUDŽBINE
    const novePorudzbine = mojePorudzbine.filter(
        (porudzbina) =>
            porudzbina.status === "na_cekanju"
    );

    // AKTIVNE PORUDŽBINE
    const aktivnePorudzbine = mojePorudzbine.filter(
        (porudzbina) =>
            porudzbina.status === "prihvacena" ||
            porudzbina.status === "u_pripremi" ||
            porudzbina.status === "spremna"
    );

    // ZAVRŠENE PORUDŽBINE
    const zavrsenePorudzbine = mojePorudzbine.filter(
        (porudzbina) =>
            porudzbina.status === "zavrsena"
    );

    // ZARADA SAMO OD ZAVRŠENIH PORUDŽBINA
    const zarada = zavrsenePorudzbine.reduce(
        (ukupno, porudzbina) =>
            ukupno + porudzbina.ukupnaCena,
        0
    );

    return (
        <View style={styles.screen}>
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                {/* NASLOV */}
                <Text style={styles.brand}>
                    e-pijaca • Prodavac
                </Text>

                <Text style={styles.welcome}>
                    Dobrodošao!
                </Text>

                <Text style={styles.title}>
                    Pregled prodaje
                </Text>

                {/* STATISTIKA */}
                <View style={styles.statsContainer}>
                    {/* NOVE */}
                    <Pressable
                        style={styles.statCard}
                        onPress={() =>
                            router.push("/prodavac-porudzbine")
                        }
                    >
                        <Text style={styles.statEmoji}>
                            🔔
                        </Text>

                        <Text style={styles.statNumber}>
                            {novePorudzbine.length}
                        </Text>

                        <Text style={styles.statLabel}>
                            Nove
                        </Text>
                    </Pressable>

                    {/* AKTIVNE */}
                    <Pressable
                        style={styles.statCard}
                        onPress={() =>
                            router.push("/prodavac-porudzbine")
                        }
                    >
                        <Text style={styles.statEmoji}>
                            📦
                        </Text>

                        <Text style={styles.statNumber}>
                            {aktivnePorudzbine.length}
                        </Text>

                        <Text style={styles.statLabel}>
                            Aktivne
                        </Text>
                    </Pressable>

                    {/* ZAVRŠENE */}
                    <Pressable
                        style={styles.statCard}
                        onPress={() =>
                            router.push("/prodavac-porudzbine")
                        }
                    >
                        <Text style={styles.statEmoji}>
                            ✅
                        </Text>

                        <Text style={styles.statNumber}>
                            {zavrsenePorudzbine.length}
                        </Text>

                        <Text style={styles.statLabel}>
                            Završene
                        </Text>
                    </Pressable>
                </View>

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
                            {zarada} RSD
                        </Text>
                    </View>
                </View>

                {/* OBAVEŠTENJE ZA NOVE PORUDŽBINE */}
                {novePorudzbine.length > 0 && (
                    <Pressable
                        style={styles.notification}
                        onPress={() =>
                            router.push("/prodavac-porudzbine")
                        }
                    >
                        <View style={styles.notificationLeft}>
                            <Text style={styles.notificationEmoji}>
                                🔔
                            </Text>

                            <View style={styles.notificationText}>
                                <Text style={styles.notificationTitle}>
                                    Imaš nove porudžbine
                                </Text>

                                <Text
                                    style={styles.notificationSubtitle}
                                >
                                    {novePorudzbine.length === 1
                                        ? "1 porudžbina čeka tvoju potvrdu"
                                        : `${novePorudzbine.length} porudžbine čekaju tvoju potvrdu`}
                                </Text>
                            </View>
                        </View>

                        <Text style={styles.arrow}>
                            ›
                        </Text>
                    </Pressable>
                )}

                {/* AKTIVNE PORUDŽBINE INFO */}
                {aktivnePorudzbine.length > 0 && (
                    <Pressable
                        style={styles.activeOrdersCard}
                        onPress={() =>
                            router.push("/prodavac-porudzbine")
                        }
                    >
                        <View style={styles.notificationLeft}>
                            <Text style={styles.notificationEmoji}>
                                📦
                            </Text>

                            <View style={styles.notificationText}>
                                <Text style={styles.notificationTitle}>
                                    Aktivne porudžbine
                                </Text>

                                <Text
                                    style={styles.notificationSubtitle}
                                >
                                    {aktivnePorudzbine.length === 1
                                        ? "Imaš 1 porudžbinu u obradi"
                                        : `Imaš ${aktivnePorudzbine.length} porudžbine u obradi`}
                                </Text>
                            </View>
                        </View>

                        <Text style={styles.arrow}>
                            ›
                        </Text>
                    </Pressable>
                )}

                {/* MOJI PROIZVODI */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>
                        Moji proizvodi
                    </Text>

                    <Pressable
                        onPress={() =>
                            router.push("/prodavac-proizvodi")
                        }
                    >
                        <Text style={styles.seeAll}>
                            Vidi sve
                        </Text>
                    </Pressable>
                </View>

                {/* NEMA PROIZVODA */}
                {mojiProizvodi.length === 0 && (
                    <View style={styles.emptyProducts}>
                        <Text style={styles.emptyEmoji}>
                            🥕
                        </Text>

                        <Text style={styles.emptyTitle}>
                            Nemaš proizvode
                        </Text>

                        <Text style={styles.emptyText}>
                            Dodaj svoj prvi proizvod.
                        </Text>
                    </View>
                )}

                {/* PRVA 3 PROIZVODA */}
                {mojiProizvodi
                    .slice(0, 3)
                    .map((proizvod) => (
                        <View
                            key={proizvod.id}
                            style={styles.productCard}
                        >
                            <View style={styles.productEmoji}>
                                <Text style={styles.emoji}>
                                    {proizvod.emoji}
                                </Text>
                            </View>

                            <View style={styles.productInfo}>
                                <Text style={styles.productName}>
                                    {proizvod.naziv}
                                </Text>

                                <Text style={styles.productPrice}>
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

                            <Pressable
                                style={styles.editButton}
                                onPress={() =>
                                    router.push({
                                        pathname: "/izmeni-proizvod",
                                        params: {
                                            id: proizvod.id.toString(),
                                        },
                                    })
                                }
                            >
                                <Text style={styles.editText}>
                                    Izmeni
                                </Text>
                            </Pressable>
                        </View>
                    ))}

                {/* DODAJ PROIZVOD */}
                <Pressable
                    style={styles.addButton}
                    onPress={() =>
                        router.push("/dodaj-proizvod")
                    }
                >
                    <Text style={styles.addButtonText}>
                        + Dodaj proizvod
                    </Text>
                </Pressable>

                {/* BRZE AKCIJE */}
                <Text style={styles.quickTitle}>
                    Brze akcije
                </Text>

                {/* PORUDŽBINE */}
                <Pressable
                    style={styles.actionCard}
                    onPress={() =>
                        router.push("/prodavac-istorija")
                    }
                >
                    <View style={styles.actionLeft}>
                        <View style={styles.actionIconBox}>
                            <Text style={styles.actionEmoji}>
                                📊
                            </Text>
                        </View>

                        <View>
                            <Text style={styles.actionTitle}>
                                Istorija prodaje
                            </Text>

                            <Text style={styles.actionSubtitle}>
                                Završene i odbijene porudžbine
                            </Text>
                        </View>
                    </View>

                    <Text style={styles.arrow}>
                        ›
                    </Text>
                </Pressable>

                <Pressable
                    style={styles.actionCard}
                    onPress={() =>
                        router.push("/prodavac-porudzbine")
                    }
                >
                    <View style={styles.actionLeft}>
                        <View style={styles.actionIconBox}>
                            <Text style={styles.actionEmoji}>
                                📦
                            </Text>
                        </View>

                        <View>
                            <Text style={styles.actionTitle}>
                                Porudžbine
                            </Text>

                            <Text style={styles.actionSubtitle}>
                                Upravljaj porudžbinama kupaca
                            </Text>
                        </View>
                    </View>

                    <Text style={styles.arrow}>
                        ›
                    </Text>
                </Pressable>

                {/* PROIZVODI */}
                <Pressable
                    style={styles.actionCard}
                    onPress={() =>
                        router.push("/prodavac-proizvodi")
                    }
                >
                    <View style={styles.actionLeft}>
                        <View style={styles.actionIconBox}>
                            <Text style={styles.actionEmoji}>
                                🥕
                            </Text>
                        </View>

                        <View>
                            <Text style={styles.actionTitle}>
                                Proizvodi
                            </Text>

                            <Text style={styles.actionSubtitle}>
                                Upravljaj svojim proizvodima
                            </Text>
                        </View>
                    </View>

                    <Text style={styles.arrow}>
                        ›
                    </Text>
                </Pressable>
            </ScrollView>

            {/* DONJA NAVIGACIJA */}
            <View style={styles.bottomNav}>
                {/* POČETNA */}
                <Pressable style={styles.navItem}>
                    <Text style={styles.navIcon}>
                        🏠
                    </Text>

                    <Text style={styles.navActive}>
                        Početna
                    </Text>
                </Pressable>

                {/* PROIZVODI */}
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

                {/* PORUDŽBINE */}
                <Pressable
                    style={styles.navItem}
                    onPress={() =>
                        router.push("/prodavac-porudzbine")
                    }
                >
                    <View>
                        <Text style={styles.navIcon}>
                            📦
                        </Text>

                        {novePorudzbine.length > 0 && (
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>
                                    {novePorudzbine.length}
                                </Text>
                            </View>
                        )}
                    </View>

                    <Text style={styles.navText}>
                        Porudžbine
                    </Text>
                </Pressable>

                {/* PROFIL */}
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
        fontSize: 14,
        color: "#6FAF4F",
        fontWeight: "700",
    },

    welcome: {
        fontSize: 15,
        color: "#777777",
        marginTop: 18,
    },

    title: {
        fontSize: 30,
        fontWeight: "bold",
        marginTop: 3,
        marginBottom: 25,
    },

    // STATISTIKA

    statsContainer: {
        flexDirection: "row",
        gap: 10,
    },

    statCard: {
        flex: 1,
        backgroundColor: "#f5f7f3",
        borderRadius: 18,
        paddingVertical: 15,
        paddingHorizontal: 10,
        alignItems: "center",
    },

    statEmoji: {
        fontSize: 23,
    },

    statNumber: {
        fontSize: 23,
        fontWeight: "bold",
        marginTop: 7,
        color: "#222222",
    },

    statLabel: {
        fontSize: 11,
        color: "#777777",
        marginTop: 3,
    },

    // ZARADA

    earningsCard: {
        backgroundColor: "#eef6e9",
        borderRadius: 18,
        padding: 18,
        marginTop: 14,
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
        fontSize: 11,
        color: "#777777",
        marginTop: 4,
    },

    earningsRight: {
        alignItems: "flex-end",
    },

    earningsEmoji: {
        fontSize: 22,
    },

    earningsAmount: {
        fontSize: 19,
        fontWeight: "bold",
        color: "#3D5A2A",
        marginTop: 3,
    },

    // OBAVEŠTENJA

    notification: {
        backgroundColor: "#fff7dc",
        borderRadius: 16,
        padding: 15,
        marginTop: 14,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },

    activeOrdersCard: {
        backgroundColor: "#eef6e9",
        borderRadius: 16,
        padding: 15,
        marginTop: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },

    notificationLeft: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },

    notificationEmoji: {
        fontSize: 25,
        marginRight: 12,
    },

    notificationText: {
        flex: 1,
    },

    notificationTitle: {
        fontSize: 14,
        fontWeight: "bold",
    },

    notificationSubtitle: {
        fontSize: 12,
        color: "#666666",
        marginTop: 3,
    },

    // PROIZVODI

    sectionHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 30,
        marginBottom: 15,
    },

    sectionTitle: {
        fontSize: 19,
        fontWeight: "bold",
    },

    seeAll: {
        color: "#6FAF4F",
        fontWeight: "600",
    },

    productCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#f7f7f7",
        borderRadius: 16,
        padding: 13,
        marginBottom: 11,
    },

    productEmoji: {
        width: 55,
        height: 55,
        backgroundColor: "#ffffff",
        borderRadius: 13,
        alignItems: "center",
        justifyContent: "center",
    },

    emoji: {
        fontSize: 30,
    },

    productInfo: {
        flex: 1,
        marginLeft: 12,
    },

    productName: {
        fontSize: 15,
        fontWeight: "bold",
    },

    productPrice: {
        fontSize: 13,
        marginTop: 3,
    },

    available: {
        color: "#57933b",
        fontSize: 11,
        marginTop: 5,
    },

    unavailable: {
        color: "#d9534f",
        fontSize: 11,
        marginTop: 5,
    },

    editButton: {
        paddingHorizontal: 11,
        paddingVertical: 8,
    },

    editText: {
        color: "#3D5A2A",
        fontWeight: "600",
        fontSize: 13,
    },

    emptyProducts: {
        backgroundColor: "#f7f7f7",
        borderRadius: 16,
        padding: 25,
        alignItems: "center",
        marginBottom: 12,
    },

    emptyEmoji: {
        fontSize: 35,
    },

    emptyTitle: {
        fontWeight: "bold",
        fontSize: 15,
        marginTop: 8,
    },

    emptyText: {
        color: "#777777",
        fontSize: 12,
        marginTop: 4,
    },

    addButton: {
        borderWidth: 2,
        borderColor: "#6FAF4F",
        borderStyle: "dashed",
        borderRadius: 14,
        paddingVertical: 15,
        alignItems: "center",
        marginTop: 5,
    },

    addButtonText: {
        color: "#3D5A2A",
        fontWeight: "bold",
        fontSize: 15,
    },

    // BRZE AKCIJE

    quickTitle: {
        fontSize: 19,
        fontWeight: "bold",
        marginTop: 30,
        marginBottom: 15,
    },

    actionCard: {
        backgroundColor: "#f7f7f7",
        borderRadius: 16,
        padding: 14,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 10,
    },

    actionLeft: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },

    actionIconBox: {
        width: 45,
        height: 45,
        backgroundColor: "#ffffff",
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },

    actionEmoji: {
        fontSize: 23,
    },

    actionTitle: {
        fontSize: 15,
        fontWeight: "bold",
    },

    actionSubtitle: {
        color: "#777777",
        fontSize: 11,
        marginTop: 3,
    },

    arrow: {
        fontSize: 25,
        color: "#999999",
    },

    // DONJA NAVIGACIJA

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

    navActive: {
        color: "#3D5A2A",
        fontSize: 11,
        fontWeight: "bold",
        marginTop: 4,
    },

    navText: {
        color: "#777777",
        fontSize: 11,
        marginTop: 4,
    },

    badge: {
        position: "absolute",
        right: -10,
        top: -5,
        backgroundColor: "#d9534f",
        minWidth: 17,
        height: 17,
        borderRadius: 9,
        alignItems: "center",
        justifyContent: "center",
    },

    badgeText: {
        color: "#ffffff",
        fontSize: 10,
        fontWeight: "bold",
    },
});