import { useRouter } from "expo-router";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { useUser } from "../context/UserContext";

export default function ProfilScreen() {
    const router = useRouter();
    const { profil } = useUser();
    //console.log("PROFIL EKRAN VIDI:", profil);

    return (
        <View style={styles.screen}>
            <ScrollView
                style={styles.container}
                contentContainerStyle={styles.content}
            >
                <Text style={styles.title}>Moj profil</Text>

                <View style={styles.profileHeader}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>👤</Text>
                    </View>

                    <Text style={styles.name}>
                        {profil.ime && profil.prezime
                            ? `${profil.ime} ${profil.prezime}`
                            : "Kupac"}
                    </Text>

                    <Text style={styles.phone}>
                        {profil.telefon || "Telefon nije unet"}
                    </Text>
                </View>

                <Text style={styles.sectionTitle}>Nalog</Text>

                <Pressable
                    style={styles.menuItem}
                    onPress={() => router.push("/licni-podaci")}
                >
                    <View>
                        <Text style={styles.menuTitle}>👤 Lični podaci</Text>
                        <Text style={styles.menuSubtitle}>
                            Ime, telefon i podaci naloga
                        </Text>
                    </View>

                    <Text style={styles.arrow}>›</Text>
                </Pressable>

                <Pressable style={styles.menuItem}>
                    <View>
                        <Text style={styles.menuTitle}>📍 Moje adrese</Text>
                        <Text style={styles.menuSubtitle}>
                            Adrese za dostavu
                        </Text>
                    </View>

                    <Text style={styles.arrow}>›</Text>
                </Pressable>

                <Text style={styles.sectionTitle}>Kupovina</Text>

                <Pressable
                    style={styles.menuItem}
                    onPress={() =>
                        router.push("/moje-porudzbine")
                    }
                >
                    <View>
                        <Text style={styles.menuTitle}>
                            📦 Moje porudžbine
                        </Text>

                        <Text style={styles.menuSubtitle}>
                            Pregled prethodnih i aktivnih porudžbina
                        </Text>
                    </View>

                    <Text style={styles.arrow}>›</Text>
                </Pressable>

                <Pressable style={styles.menuItem}>
                    <View>
                        <Text style={styles.menuTitle}>❤️ Omiljeni proizvodi</Text>
                        <Text style={styles.menuSubtitle}>
                            Sačuvani proizvodi
                        </Text>
                    </View>

                    <Text style={styles.arrow}>›</Text>
                </Pressable>

                <Pressable style={styles.logoutButton}>
                    <Text style={styles.logoutText}>Odjavi se</Text>
                </Pressable>
            </ScrollView>

            <View style={styles.bottomNav}>
                <Pressable
                    style={styles.navItem}
                    onPress={() => router.replace("/kupac")}
                >
                    <Text style={styles.navIcon}>🏠</Text>
                    <Text style={styles.navText}>Početna</Text>
                </Pressable>

                <Pressable
                    style={styles.navItem}
                    onPress={() => router.push("/pretraga")}
                >
                    <Text style={styles.navIcon}>🔍</Text>
                    <Text style={styles.navText}>Pretraga</Text>
                </Pressable>

                <Pressable
                    style={styles.navItem}
                    onPress={() => router.push("/korpa")}
                >
                    <Text style={styles.navIcon}>🛒</Text>
                    <Text style={styles.navText}>Korpa</Text>
                </Pressable>

                <Pressable style={styles.navItem}>
                    <Text style={styles.navIcon}>👤</Text>
                    <Text style={styles.activeNavText}>Profil</Text>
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

    container: {
        flex: 1,
    },

    content: {
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 40,
    },

    title: {
        fontSize: 30,
        fontWeight: "bold",
        marginBottom: 30,
    },

    profileHeader: {
        alignItems: "center",
        marginBottom: 35,
    },

    avatar: {
        width: 95,
        height: 95,
        borderRadius: 50,
        backgroundColor: "#e7f2df",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 15,
    },

    avatarText: {
        fontSize: 48,
    },

    name: {
        fontSize: 22,
        fontWeight: "bold",
    },

    phone: {
        fontSize: 14,
        color: "#777777",
        marginTop: 5,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 12,
        marginTop: 10,
    },

    menuItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#f7f7f7",
        padding: 17,
        borderRadius: 14,
        marginBottom: 12,
    },

    menuTitle: {
        fontSize: 16,
        fontWeight: "600",
    },

    menuSubtitle: {
        fontSize: 12,
        color: "#777777",
        marginTop: 5,
        maxWidth: 260,
    },

    arrow: {
        fontSize: 28,
        color: "#777777",
    },

    logoutButton: {
        borderWidth: 1,
        borderColor: "#c0392b",
        paddingVertical: 15,
        borderRadius: 14,
        alignItems: "center",
        marginTop: 25,
    },

    logoutText: {
        color: "#c0392b",
        fontSize: 16,
        fontWeight: "bold",
    },

    bottomNav: {
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        backgroundColor: "#ffffff",
        borderTopWidth: 1,
        borderTopColor: "#e5e5e5",
        paddingTop: 10,
        paddingBottom: 25,
    },

    navItem: {
        alignItems: "center",
        width: "25%",
    },

    navIcon: {
        fontSize: 22,
        marginBottom: 4,
    },

    navText: {
        fontSize: 12,
        color: "#777777",
    },

    activeNavText: {
        fontSize: 12,
        color: "#2e7d32",
        fontWeight: "bold",
    },
});