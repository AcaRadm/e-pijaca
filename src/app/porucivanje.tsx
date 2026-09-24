import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrderContext";
import { useUser } from "../context/UserContext";
import { useProducts } from "../context/ProductContext";

export default function PorucivanjeScreen() {
    const router = useRouter();

    const { korpa, isprazniKorpu } = useCart();
    const { dodajPorudzbinu } = useOrders();
    const { profil } = useUser();
    const { proizvodi, smanjiZalihu } = useProducts();

    const [ime, setIme] = useState(
        `${profil.ime} ${profil.prezime}`.trim()
    );

    const [telefon, setTelefon] = useState(
        profil.telefon
    );

    const [adresa, setAdresa] = useState(
        profil.adresa && profil.grad
            ? `${profil.adresa}, ${profil.grad}`
            : profil.adresa
    );

    const [napomena, setNapomena] = useState("");

    const [placanje, setPlacanje] =
        useState("pouzecem");

    const ukupnaCena = korpa.reduce(
        (ukupno, proizvod) =>
            ukupno +
            proizvod.cena * proizvod.kolicina,
        0
    );

    const potvrdiPorudzbinu = () => {
        if (!ime.trim()) {
            Alert.alert(
                "Nedostaje ime",
                "Unesite ime i prezime."
            );
            return;
        }

        if (!telefon.trim()) {
            Alert.alert(
                "Nedostaje telefon",
                "Unesite broj telefona."
            );
            return;
        }

        if (!adresa.trim()) {
            Alert.alert(
                "Nedostaje adresa",
                "Unesite adresu za dostavu."
            );
            return;
        }

        if (korpa.length === 0) {
            Alert.alert(
                "Korpa je prazna",
                "Dodajte proizvod pre poručivanja."
            );
            return;
        }

        // Poslednja provera zaliha pre kreiranja porudžbine
        for (const stavka of korpa) {
            const proizvod = proizvodi.find(
                (proizvod) =>
                    proizvod.id === stavka.id
            );

            if (!proizvod) {
                Alert.alert(
                    "Proizvod nije pronađen",
                    `${stavka.naziv} više ne postoji u ponudi.`
                );
                return;
            }

            if (
                !proizvod.dostupno ||
                proizvod.zaliha <= 0
            ) {
                Alert.alert(
                    "Proizvod nije dostupan",
                    `${stavka.naziv} trenutno nije dostupan.`
                );
                return;
            }

            if (
                stavka.kolicina >
                proizvod.zaliha
            ) {
                Alert.alert(
                    "Nedovoljno na stanju",
                    `Za proizvod "${stavka.naziv}" dostupno je samo ${proizvod.zaliha} ${proizvod.jedinica}.`
                );
                return;
            }
        }

        /*
          Grupisanje proizvoda po prodavcu.
    
          Primer:
    
          Petrović:
          - paradajz
          - krompir
    
          Jovanović:
          - jabuke
        */
        const proizvodiPoProdavcu =
            korpa.reduce<
                Record<string, typeof korpa>
            >((grupe, proizvod) => {
                const prodavac =
                    proizvod.prodavac;

                if (!grupe[prodavac]) {
                    grupe[prodavac] = [];
                }

                grupe[prodavac].push(proizvod);

                return grupe;
            }, {});

        /*
          Za svakog prodavca pravimo
          posebnu porudžbinu.
        */
        Object.entries(
            proizvodiPoProdavcu
        ).forEach(
            ([prodavac, proizvodi]) => {
                const cenaZaProdavca =
                    proizvodi.reduce(
                        (ukupno, proizvod) =>
                            ukupno +
                            proizvod.cena *
                            proizvod.kolicina,
                        0
                    );

                dodajPorudzbinu({
                    prodavac,

                    ime: ime.trim(),
                    telefon: telefon.trim(),
                    adresa: adresa.trim(),
                    napomena: napomena.trim(),

                    proizvodi,

                    ukupnaCena: cenaZaProdavca,

                    placanje,
                });
            }
        );

        // SKIDANJE SA ZALIHA
        korpa.forEach((stavka) => {
            smanjiZalihu(
                stavka.id,
                stavka.kolicina
            );
        });

        isprazniKorpu();

        router.replace(
            "/uspesna-porudzbina"
        );
    };

    return (
        <View style={styles.screen}>
            <ScrollView
                contentContainerStyle={
                    styles.content
                }
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="on-drag"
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

                <Text style={styles.brand}>
                    e-pijaca
                </Text>

                <Text style={styles.title}>
                    Poručivanje
                </Text>

                <Text style={styles.subtitle}>
                    Unesi podatke za dostavu i potvrdi
                    porudžbinu.
                </Text>

                {/* LIČNI PODACI */}
                <Text style={styles.sectionTitle}>
                    Podaci za dostavu
                </Text>

                <Text style={styles.label}>
                    Ime i prezime
                </Text>

                <TextInput
                    style={styles.input}
                    placeholder="npr. Marko Marković"
                    value={ime}
                    onChangeText={setIme}
                />

                <Text style={styles.label}>
                    Broj telefona
                </Text>

                <TextInput
                    style={styles.input}
                    placeholder="+381..."
                    value={telefon}
                    onChangeText={setTelefon}
                    keyboardType="phone-pad"
                />

                <Text style={styles.label}>
                    Adresa
                </Text>

                <TextInput
                    style={styles.input}
                    placeholder="Ulica i broj"
                    value={adresa}
                    onChangeText={setAdresa}
                />

                <Text style={styles.label}>
                    Napomena
                </Text>

                <TextInput
                    style={[
                        styles.input,
                        styles.noteInput,
                    ]}
                    placeholder="Sprat, ulaz, dodatna napomena..."
                    value={napomena}
                    onChangeText={setNapomena}
                    multiline
                    textAlignVertical="top"
                />

                {/* PLAĆANJE */}
                <Text style={styles.sectionTitle}>
                    Način plaćanja
                </Text>

                <Pressable
                    style={[
                        styles.paymentOption,
                        placanje === "pouzecem" &&
                        styles.paymentOptionActive,
                    ]}
                    onPress={() =>
                        setPlacanje("pouzecem")
                    }
                >
                    <View>
                        <Text
                            style={styles.paymentTitle}
                        >
                            💵 Plaćanje pouzećem
                        </Text>

                        <Text
                            style={
                                styles.paymentSubtitle
                            }
                        >
                            Plati prilikom preuzimanja
                        </Text>
                    </View>

                    <View
                        style={[
                            styles.radio,
                            placanje === "pouzecem" &&
                            styles.radioActive,
                        ]}
                    >
                        {placanje === "pouzecem" && (
                            <View
                                style={styles.radioDot}
                            />
                        )}
                    </View>
                </Pressable>

                {/* KARTICA - ZA SADA NEAKTIVNA */}
                <View
                    style={[
                        styles.paymentOption,
                        styles.paymentDisabled,
                    ]}
                >
                    <View style={{ flex: 1 }}>
                        <Text
                            style={styles.paymentTitle}
                        >
                            💳 Platna kartica
                        </Text>

                        <Text
                            style={
                                styles.paymentSubtitle
                            }
                        >
                            Uskoro dostupno
                        </Text>
                    </View>

                    <View style={styles.soonBadge}>
                        <Text
                            style={styles.soonBadgeText}
                        >
                            USKORO
                        </Text>
                    </View>
                </View>

                {/* PREGLED PORUDŽBINE */}
                <Text style={styles.sectionTitle}>
                    Tvoja porudžbina
                </Text>

                <View style={styles.orderCard}>
                    {korpa.map((proizvod) => (
                        <View
                            key={proizvod.id}
                            style={styles.orderItem}
                        >
                            <View
                                style={styles.orderLeft}
                            >
                                <Text
                                    style={
                                        styles.orderEmoji
                                    }
                                >
                                    {proizvod.emoji}
                                </Text>

                                <View
                                    style={
                                        styles.orderInfo
                                    }
                                >
                                    <Text
                                        style={
                                            styles.orderName
                                        }
                                    >
                                        {proizvod.naziv}
                                    </Text>

                                    <Text
                                        style={
                                            styles.orderSeller
                                        }
                                    >
                                        {proizvod.prodavac}
                                    </Text>

                                    <Text
                                        style={
                                            styles.orderQuantity
                                        }
                                    >
                                        {proizvod.kolicina} ×{" "}
                                        {proizvod.cena} RSD
                                    </Text>
                                </View>
                            </View>

                            <Text
                                style={styles.orderPrice}
                            >
                                {proizvod.cena *
                                    proizvod.kolicina}{" "}
                                RSD
                            </Text>
                        </View>
                    ))}

                    <View style={styles.divider} />

                    <View style={styles.totalRow}>
                        <Text
                            style={styles.totalLabel}
                        >
                            Ukupno
                        </Text>

                        <Text
                            style={styles.totalPrice}
                        >
                            {ukupnaCena} RSD
                        </Text>
                    </View>
                </View>

                {/* INFO ZA VIŠE PRODAVACA */}
                {new Set(
                    korpa.map(
                        (proizvod) =>
                            proizvod.prodavac
                    )
                ).size > 1 && (
                        <View style={styles.infoBox}>
                            <Text style={styles.infoIcon}>
                                ℹ️
                            </Text>

                            <Text style={styles.infoText}>
                                Proizvodi su od više
                                prodavaca. Porudžbina će
                                automatski biti podeljena po
                                prodavcima.
                            </Text>
                        </View>
                    )}

                {/* POTVRDA */}
                <Pressable
                    style={styles.confirmButton}
                    onPress={potvrdiPorudzbinu}
                >
                    <Text
                        style={
                            styles.confirmButtonText
                        }
                    >
                        Potvrdi porudžbinu
                    </Text>
                </Pressable>

                <Text style={styles.bottomInfo}>
                    Potvrdom porudžbine prodavac će
                    dobiti zahtev za tvoju porudžbinu.
                </Text>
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

    brand: {
        color: "#6FAF4F",
        fontSize: 14,
        fontWeight: "700",
    },

    title: {
        fontSize: 30,
        fontWeight: "bold",
        marginTop: 7,
    },

    subtitle: {
        color: "#777777",
        fontSize: 14,
        lineHeight: 20,
        marginTop: 6,
        marginBottom: 28,
    },

    sectionTitle: {
        fontSize: 19,
        fontWeight: "bold",
        marginTop: 20,
        marginBottom: 15,
    },

    label: {
        fontSize: 13,
        fontWeight: "600",
        marginBottom: 7,
    },

    input: {
        backgroundColor: "#f5f5f5",
        borderRadius: 13,
        paddingHorizontal: 15,
        paddingVertical: 14,
        fontSize: 15,
        marginBottom: 16,
    },

    noteInput: {
        minHeight: 90,
    },

    paymentOption: {
        backgroundColor: "#f7f7f7",
        borderRadius: 15,
        padding: 16,
        marginBottom: 10,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderWidth: 2,
        borderColor: "transparent",
    },

    paymentOptionActive: {
        borderColor: "#6FAF4F",
        backgroundColor: "#f3f8f0",
    },

    paymentDisabled: {
        opacity: 0.55,
    },

    paymentTitle: {
        fontSize: 15,
        fontWeight: "bold",
    },

    paymentSubtitle: {
        color: "#777777",
        fontSize: 12,
        marginTop: 4,
    },

    radio: {
        width: 22,
        height: 22,
        borderRadius: 11,
        borderWidth: 2,
        borderColor: "#bbbbbb",
        alignItems: "center",
        justifyContent: "center",
    },

    radioActive: {
        borderColor: "#6FAF4F",
    },

    radioDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: "#6FAF4F",
    },

    soonBadge: {
        backgroundColor: "#dddddd",
        borderRadius: 8,
        paddingHorizontal: 8,
        paddingVertical: 5,
    },

    soonBadgeText: {
        fontSize: 9,
        fontWeight: "bold",
        color: "#777777",
    },

    orderCard: {
        backgroundColor: "#f7f7f7",
        borderRadius: 17,
        padding: 15,
    },

    orderItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 15,
    },

    orderLeft: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },

    orderEmoji: {
        fontSize: 30,
        marginRight: 11,
    },

    orderInfo: {
        flex: 1,
    },

    orderName: {
        fontSize: 14,
        fontWeight: "bold",
    },

    orderSeller: {
        color: "#888888",
        fontSize: 10,
        marginTop: 2,
    },

    orderQuantity: {
        color: "#777777",
        fontSize: 11,
        marginTop: 3,
    },

    orderPrice: {
        fontSize: 13,
        fontWeight: "700",
        marginLeft: 10,
    },

    divider: {
        height: 1,
        backgroundColor: "#dddddd",
        marginVertical: 5,
    },

    totalRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingTop: 13,
    },

    totalLabel: {
        fontSize: 16,
        fontWeight: "bold",
    },

    totalPrice: {
        color: "#3D5A2A",
        fontSize: 21,
        fontWeight: "bold",
    },

    infoBox: {
        backgroundColor: "#eef6e9",
        borderRadius: 14,
        padding: 14,
        marginTop: 15,
        flexDirection: "row",
        alignItems: "flex-start",
    },

    infoIcon: {
        fontSize: 17,
        marginRight: 9,
    },

    infoText: {
        flex: 1,
        color: "#555555",
        fontSize: 12,
        lineHeight: 18,
    },

    confirmButton: {
        backgroundColor: "#6FAF4F",
        borderRadius: 15,
        paddingVertical: 17,
        alignItems: "center",
        marginTop: 25,
    },

    confirmButtonText: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "bold",
    },

    bottomInfo: {
        color: "#888888",
        fontSize: 11,
        textAlign: "center",
        lineHeight: 16,
        marginTop: 12,
    },
});