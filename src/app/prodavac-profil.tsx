import { useRouter } from "expo-router";
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { useOrders } from "../context/OrderContext";
import { useProducts } from "../context/ProductContext";
import { useSeller } from "../context/SellerContext";

export default function ProdavacProfilScreen() {
    const router = useRouter();

    const { profilProdavca } = useSeller();

    const { porudzbine } = useOrders();
    const { proizvodi } = useProducts();

    const mojiProizvodi = proizvodi.filter(
        (proizvod) =>
            proizvod.prodavac === profilProdavca.naziv
    );

    const mojePorudzbine = porudzbine.filter(
        (porudzbina) =>
            porudzbina.prodavac === profilProdavca.naziv
    );

    const zavrsenePorudzbine = mojePorudzbine.filter(
        (porudzbina) =>
            porudzbina.status === "zavrsena"
    );

    const ukupnaZarada = zavrsenePorudzbine.reduce(
        (ukupno, porudzbina) =>
            ukupno + porudzbina.ukupnaCena,
        0
    );

    const prikaziUskoro = (naziv: string) => {
        Alert.alert(
            naziv,
            "Ovu opciju ćemo povezati kada dodamo korisničke naloge i bazu."
        );
    };

    return (
        <View style={styles.screen}>
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                {/* HEADER */}
                <Text style={styles.brand}>
                    e-pijaca • Prodavac
                </Text>

                <Text style={styles.title}>
                    Moj profil
                </Text>

                {/* PROFIL */}
                <View style={styles.profileCard}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarEmoji}>
                            👨‍🌾
                        </Text>
                    </View>

                    <Text style={styles.name}>
                        {profilProdavca.naziv}
                    </Text>

                    <Text style={styles.location}>
                        📍 {profilProdavca.grad || "Lokacija nije uneta"}
                    </Text>

                    <View style={styles.sellerBadge}>
                        <Text style={styles.sellerBadgeText}>
                            Prodavac
                        </Text>
                    </View>
                </View>

                {/* STATISTIKA */}
                <View style={styles.statsRow}>
                    <View style={styles.statCard}>
                        <Text style={styles.statNumber}>
                            {mojiProizvodi.length}
                        </Text>

                        <Text style={styles.statLabel}>
                            Proizvodi
                        </Text>
                    </View>

                    <View style={styles.statCard}>
                        <Text style={styles.statNumber}>
                            {zavrsenePorudzbine.length}
                        </Text>

                        <Text style={styles.statLabel}>
                            Prodaje
                        </Text>
                    </View>

                    <View style={styles.statCard}>
                        <Text style={styles.statNumber}>
                            {ukupnaZarada}
                        </Text>

                        <Text style={styles.statLabel}>
                            RSD
                        </Text>
                    </View>
                </View>

                <Text style={styles.sectionTitle}>
                    Prodavnica
                </Text>

                {/* MOJI PROIZVODI */}
                <Pressable
                    style={styles.menuCard}
                    onPress={() =>
                        router.push("/prodavac-proizvodi")
                    }
                >
                    <View style={styles.menuLeft}>
                        <View style={styles.iconBox}>
                            <Text style={styles.icon}>
                                🥕
                            </Text>
                        </View>

                        <View style={styles.menuTextContainer}>
                            <Text style={styles.menuTitle}>
                                Moji proizvodi
                            </Text>

                            <Text style={styles.menuSubtitle}>
                                Dodaj i uređuj proizvode
                            </Text>
                        </View>
                    </View>

                    <Text style={styles.arrow}>›</Text>
                </Pressable>

                {/* PORUDŽBINE */}
                <Pressable
                    style={styles.menuCard}
                    onPress={() =>
                        router.push("/prodavac-porudzbine")
                    }
                >
                    <View style={styles.menuLeft}>
                        <View style={styles.iconBox}>
                            <Text style={styles.icon}>
                                📦
                            </Text>
                        </View>

                        <View style={styles.menuTextContainer}>
                            <Text style={styles.menuTitle}>
                                Porudžbine
                            </Text>

                            <Text style={styles.menuSubtitle}>
                                Upravljaj porudžbinama kupaca
                            </Text>
                        </View>
                    </View>

                    <Text style={styles.arrow}>›</Text>
                </Pressable>

                {/* ISTORIJA */}
                <Pressable
                    style={styles.menuCard}
                    onPress={() =>
                        router.push("/prodavac-istorija")
                    }
                >
                    <View style={styles.menuLeft}>
                        <View style={styles.iconBox}>
                            <Text style={styles.icon}>
                                📊
                            </Text>
                        </View>

                        <View style={styles.menuTextContainer}>
                            <Text style={styles.menuTitle}>
                                Istorija prodaje
                            </Text>

                            <Text style={styles.menuSubtitle}>
                                Završene i odbijene porudžbine
                            </Text>
                        </View>
                    </View>

                    <Text style={styles.arrow}>›</Text>
                </Pressable>

                <Text style={styles.sectionTitle}>
                    Podešavanja
                </Text>

                {/* PODACI GAZDINSTVA */}
                <Pressable
                    style={styles.menuCard}
                    onPress={() =>
                        router.push("/podaci-gazdinstva")
                    }
                >
                    <View style={styles.menuLeft}>
                        <View style={styles.iconBox}>
                            <Text style={styles.icon}>
                                🏡
                            </Text>
                        </View>

                        <View style={styles.menuTextContainer}>
                            <Text style={styles.menuTitle}>
                                Podaci gazdinstva
                            </Text>

                            <Text style={styles.menuSubtitle}>
                                Naziv, opis i kontakt podaci
                            </Text>
                        </View>
                    </View>

                    <Text style={styles.arrow}>›</Text>
                </Pressable>

                {/* LOKACIJA */}
                <Pressable
                    style={styles.menuCard}
                    onPress={() =>
                        prikaziUskoro("Lokacija i dostava")
                    }
                >
                    <View style={styles.menuLeft}>
                        <View style={styles.iconBox}>
                            <Text style={styles.icon}>
                                📍
                            </Text>
                        </View>

                        <View style={styles.menuTextContainer}>
                            <Text style={styles.menuTitle}>
                                Lokacija i dostava
                            </Text>

                            <Text style={styles.menuSubtitle}>
                                Podesi lokaciju i način preuzimanja
                            </Text>
                        </View>
                    </View>

                    <Text style={styles.arrow}>›</Text>
                </Pressable>

                {/* ISPLATA */}
                <Pressable
                    style={styles.menuCard}
                    onPress={() =>
                        prikaziUskoro("Isplata")
                    }
                >
                    <View style={styles.menuLeft}>
                        <View style={styles.iconBox}>
                            <Text style={styles.icon}>
                                💳
                            </Text>
                        </View>

                        <View style={styles.menuTextContainer}>
                            <Text style={styles.menuTitle}>
                                Isplata
                            </Text>

                            <Text style={styles.menuSubtitle}>
                                Podešavanja načina isplate
                            </Text>
                        </View>
                    </View>

                    <Text style={styles.arrow}>›</Text>
                </Pressable>

                {/* ODJAVA */}
                <Pressable
                    style={styles.logoutButton}
                    onPress={() =>
                        Alert.alert(
                            "Odjava",
                            "Pravu prijavu i odjavu dodaćemo kada povežemo korisničke naloge."
                        )
                    }
                >
                    <Text style={styles.logoutText}>
                        Odjavi se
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

                <Pressable style={styles.navItem}>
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

    brand: {
        fontSize: 14,
        color: "#6FAF4F",
        fontWeight: "700",
    },

    title: {
        fontSize: 30,
        fontWeight: "bold",
        marginTop: 5,
        marginBottom: 22,
    },

    profileCard: {
        backgroundColor: "#f5f7f3",
        borderRadius: 20,
        padding: 22,
        alignItems: "center",
    },

    avatar: {
        width: 82,
        height: 82,
        borderRadius: 41,
        backgroundColor: "#ffffff",
        alignItems: "center",
        justifyContent: "center",
    },

    avatarEmoji: {
        fontSize: 43,
    },

    name: {
        fontSize: 20,
        fontWeight: "bold",
        marginTop: 13,
    },

    location: {
        color: "#777777",
        fontSize: 12,
        marginTop: 6,
    },

    sellerBadge: {
        backgroundColor: "#e2f2dc",
        paddingHorizontal: 13,
        paddingVertical: 6,
        borderRadius: 20,
        marginTop: 11,
    },

    sellerBadgeText: {
        color: "#3D5A2A",
        fontSize: 11,
        fontWeight: "700",
    },

    statsRow: {
        flexDirection: "row",
        gap: 10,
        marginTop: 15,
    },

    statCard: {
        flex: 1,
        backgroundColor: "#f7f7f7",
        borderRadius: 15,
        paddingVertical: 14,
        alignItems: "center",
    },

    statNumber: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#3D5A2A",
    },

    statLabel: {
        color: "#777777",
        fontSize: 10,
        marginTop: 4,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 28,
        marginBottom: 12,
    },

    menuCard: {
        backgroundColor: "#f7f7f7",
        borderRadius: 15,
        padding: 13,
        marginBottom: 10,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },

    menuLeft: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },

    iconBox: {
        width: 45,
        height: 45,
        borderRadius: 12,
        backgroundColor: "#ffffff",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },

    icon: {
        fontSize: 22,
    },

    menuTextContainer: {
        flex: 1,
    },

    menuTitle: {
        fontSize: 14,
        fontWeight: "bold",
    },

    menuSubtitle: {
        color: "#777777",
        fontSize: 11,
        marginTop: 3,
    },

    arrow: {
        color: "#999999",
        fontSize: 25,
        marginLeft: 8,
    },

    logoutButton: {
        borderWidth: 1,
        borderColor: "#d9534f",
        borderRadius: 14,
        paddingVertical: 14,
        alignItems: "center",
        marginTop: 22,
    },

    logoutText: {
        color: "#d9534f",
        fontWeight: "bold",
        fontSize: 14,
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