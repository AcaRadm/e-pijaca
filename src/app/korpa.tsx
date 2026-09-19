import { useRouter } from "expo-router";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { useCart } from "../context/CartContext";

export default function KorpaScreen() {
    const router = useRouter();

    const {
        korpa,
        povecajKolicinu,
        smanjiKolicinu,
        obrisiIzKorpe,
    } = useCart();

    const ukupnaCena = korpa.reduce(
        (ukupno, stavka) =>
            ukupno + stavka.cena * stavka.kolicina,
        0
    );

    return (
        <View style={styles.screen}>
            <ScrollView
                style={styles.container}
                contentContainerStyle={styles.content}
            >
                <Text style={styles.title}>Moja korpa</Text>

                {korpa.length === 0 ? (
                    <View style={styles.emptyCart}>
                        <Text style={styles.cartEmoji}>🛒</Text>

                        <Text style={styles.emptyTitle}>
                            Korpa je prazna
                        </Text>

                        <Text style={styles.emptyText}>
                            Dodaj proizvode u korpu da bi se pojavili ovde.
                        </Text>

                        <Pressable
                            style={styles.shopButton}
                            onPress={() => router.push("/pretraga")}
                        >
                            <Text style={styles.shopButtonText}>
                                Pronađi proizvode
                            </Text>
                        </Pressable>
                    </View>
                ) : (
                    <>
                        {korpa.map((stavka) => (
                            <View
                                key={stavka.id}
                                style={styles.cartItem}
                            >
                                <View style={styles.topRow}>
                                    <View style={styles.emojiContainer}>
                                        <Text style={styles.productEmoji}>
                                            {stavka.emoji}
                                        </Text>
                                    </View>

                                    <View style={styles.productInfo}>
                                        <Text style={styles.productName}>
                                            {stavka.naziv}
                                        </Text>

                                        <Text style={styles.seller}>
                                            {stavka.prodavac}
                                        </Text>

                                        <Text style={styles.price}>
                                            {stavka.cena} RSD/{stavka.jedinica}
                                        </Text>
                                    </View>
                                </View>

                                <View style={styles.controlsRow}>
                                    <View style={styles.quantityControls}>
                                        <Pressable
                                            style={styles.quantityButton}
                                            onPress={() =>
                                                smanjiKolicinu(stavka.id)
                                            }
                                        >
                                            <Text style={styles.quantityButtonText}>
                                                −
                                            </Text>
                                        </Pressable>

                                        <Text style={styles.quantity}>
                                            {stavka.kolicina}
                                        </Text>

                                        <Pressable
                                            style={styles.quantityButton}
                                            onPress={() =>
                                                povecajKolicinu(stavka.id)
                                            }
                                        >
                                            <Text style={styles.quantityButtonText}>
                                                +
                                            </Text>
                                        </Pressable>
                                    </View>

                                    <Text style={styles.itemTotal}>
                                        {stavka.cena * stavka.kolicina} RSD
                                    </Text>
                                </View>

                                <Pressable
                                    style={styles.deleteButton}
                                    onPress={() =>
                                        obrisiIzKorpe(stavka.id)
                                    }
                                >
                                    <Text style={styles.deleteText}>
                                        🗑️ Obriši
                                    </Text>
                                </Pressable>
                            </View>
                        ))}

                        <View style={styles.totalContainer}>
                            <Text style={styles.totalLabel}>
                                Ukupno
                            </Text>

                            <Text style={styles.totalPrice}>
                                {ukupnaCena} RSD
                            </Text>
                        </View>

                        <Pressable
                            style={styles.orderButton}
                            onPress={() => router.push("/porucivanje")}
                        >
                            <Text style={styles.orderButtonText}>
                                Nastavi na poručivanje
                            </Text>
                        </Pressable>
                    </>
                )}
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

                <Pressable style={styles.navItem}>
                    <Text style={styles.navIcon}>🛒</Text>
                    <Text style={styles.activeNavText}>
                        Korpa
                    </Text>
                </Pressable>

                <Pressable
                    style={styles.navItem}
                    onPress={() => router.push("/profil")}
                >
                    <Text style={styles.navIcon}>👤</Text>
                    <Text style={styles.navText}>Profil</Text>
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
        flexGrow: 1,
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 30,
    },

    title: {
        fontSize: 30,
        fontWeight: "bold",
        marginBottom: 30,
    },

    emptyCart: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingBottom: 100,
    },

    cartEmoji: {
        fontSize: 80,
        marginBottom: 20,
    },

    emptyTitle: {
        fontSize: 22,
        fontWeight: "bold",
    },

    emptyText: {
        fontSize: 15,
        color: "#777777",
        textAlign: "center",
        marginTop: 10,
        maxWidth: 280,
        lineHeight: 22,
    },

    shopButton: {
        backgroundColor: "#6FAF4F",
        paddingVertical: 14,
        paddingHorizontal: 25,
        borderRadius: 14,
        marginTop: 25,
    },

    shopButtonText: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "bold",
    },

    cartItem: {
        backgroundColor: "#f7f7f7",
        padding: 15,
        borderRadius: 16,
        marginBottom: 15,
    },

    topRow: {
        flexDirection: "row",
        alignItems: "center",
    },

    emojiContainer: {
        width: 65,
        height: 65,
        backgroundColor: "#ffffff",
        borderRadius: 14,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 12,
    },

    productEmoji: {
        fontSize: 38,
    },

    productInfo: {
        flex: 1,
    },

    productName: {
        fontSize: 17,
        fontWeight: "bold",
    },

    seller: {
        fontSize: 12,
        color: "#777777",
        marginTop: 3,
    },

    price: {
        fontSize: 14,
        color: "#3D5A2A",
        marginTop: 6,
        fontWeight: "600",
    },

    controlsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 15,
    },

    quantityControls: {
        flexDirection: "row",
        alignItems: "center",
    },

    quantityButton: {
        width: 38,
        height: 38,
        backgroundColor: "#ffffff",
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
    },

    quantityButtonText: {
        fontSize: 21,
        fontWeight: "bold",
    },

    quantity: {
        fontSize: 17,
        fontWeight: "bold",
        marginHorizontal: 15,
    },

    itemTotal: {
        fontSize: 17,
        fontWeight: "bold",
        color: "#3D5A2A",
    },

    deleteButton: {
        alignSelf: "flex-start",
        marginTop: 15,
    },

    deleteText: {
        fontSize: 14,
        color: "#c0392b",
        fontWeight: "600",
    },

    totalContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 15,
        paddingTop: 20,
        borderTopWidth: 1,
        borderTopColor: "#dddddd",
    },

    totalLabel: {
        fontSize: 20,
        fontWeight: "bold",
    },

    totalPrice: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#3D5A2A",
    },

    orderButton: {
        backgroundColor: "#6FAF4F",
        paddingVertical: 16,
        borderRadius: 14,
        alignItems: "center",
        marginTop: 25,
    },

    orderButtonText: {
        color: "#ffffff",
        fontSize: 17,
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