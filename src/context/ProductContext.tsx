import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";

export type Proizvod = {
    id: number;
    naziv: string;
    prodavac: string;
    cena: number;
    jedinica: string;
    emoji: string;
    kategorija: string;
    opis: string;
    dostupno: boolean;
    zaliha: number;
};

type NoviProizvod = {
    naziv: string;
    prodavac: string;
    cena: number;
    jedinica: string;
    emoji: string;
    kategorija: string;
    opis: string;
    zaliha: number;
};

type IzmenaProizvoda = {
    naziv: string;
    cena: number;
    jedinica: string;
    emoji: string;
    kategorija: string;
    opis: string;
    zaliha: number;
};

type ProductContextType = {
    proizvodi: Proizvod[];

    dodajProizvod: (
        proizvod: NoviProizvod
    ) => void;

    izmeniProizvod: (
        id: number,
        podaci: IzmenaProizvoda
    ) => void;

    promeniDostupnost: (
        id: number
    ) => void;

    obrisiProizvod: (
        id: number
    ) => void;

    smanjiZalihu: (
        id: number,
        kolicina: number
    ) => void;

    povecajZalihu: (
        id: number,
        kolicina: number
    ) => void;

    promeniNazivProdavca: (
        stariNaziv: string,
        noviNaziv: string
    ) => void;
};

const ProductContext =
    createContext<
        ProductContextType | undefined
    >(undefined);

const STORAGE_KEY =
    "@e_pijaca_proizvodi";

const pocetniProizvodi: Proizvod[] = [
    {
        id: 1,
        naziv: "Domaći paradajz",
        prodavac:
            "Gazdinstvo Petrović",
        cena: 180,
        jedinica: "kg",
        emoji: "🍅",
        kategorija: "Povrće",
        opis:
            "Svež domaći paradajz direktno sa gazdinstva.",
        dostupno: true,
        zaliha: 20,
    },
    {
        id: 2,
        naziv: "Domaće jabuke",
        prodavac:
            "Farma Jovanović",
        cena: 150,
        jedinica: "kg",
        emoji: "🍏",
        kategorija: "Voće",
        opis:
            "Sočne domaće jabuke.",
        dostupno: true,
        zaliha: 30,
    },
    {
        id: 3,
        naziv: "Sveža jaja",
        prodavac:
            "Gazdinstvo Nikolić",
        cena: 250,
        jedinica: "10 kom",
        emoji: "🥚",
        kategorija: "Jaja",
        opis:
            "Sveža domaća jaja.",
        dostupno: true,
        zaliha: 15,
    },
    {
        id: 4,
        naziv: "Mladi krompir",
        prodavac:
            "Gazdinstvo Petrović",
        cena: 120,
        jedinica: "kg",
        emoji: "🥔",
        kategorija: "Povrće",
        opis:
            "Mladi domaći krompir.",
        dostupno: true,
        zaliha: 40,
    },
    {
        id: 5,
        naziv: "Domaće jagode",
        prodavac:
            "Gazdinstvo Petrović",
        cena: 350,
        jedinica: "kg",
        emoji: "🍓",
        kategorija: "Voće",
        opis:
            "Sveže i slatke domaće jagode.",
        dostupno: false,
        zaliha: 0,
    },
    {
        id: 6,
        naziv: "Domaće mleko",
        prodavac:
            "Gazdinstvo Stojanović",
        cena: 160,
        jedinica: "l",
        emoji: "🥛",
        kategorija:
            "Mlečni proizvodi",
        opis:
            "Sveže domaće mleko.",
        dostupno: true,
        zaliha: 25,
    },
    {
        id: 7,
        naziv: "Domaći sir",
        prodavac:
            "Gazdinstvo Stojanović",
        cena: 850,
        jedinica: "kg",
        emoji: "🧀",
        kategorija:
            "Mlečni proizvodi",
        opis:
            "Tradicionalni domaći sir.",
        dostupno: true,
        zaliha: 10,
    },
];

export function ProductProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [proizvodi, setProizvodi] =
        useState<Proizvod[]>(
            pocetniProizvodi
        );

    const [
        podaciUcitani,
        setPodaciUcitani,
    ] = useState(false);

    // Učitavanje sačuvanih proizvoda
    // kada se aplikacija pokrene.
    useEffect(() => {
        const ucitajProizvode =
            async () => {
                try {
                    const sacuvaniProizvodi =
                        await AsyncStorage.getItem(
                            STORAGE_KEY
                        );

                    if (
                        sacuvaniProizvodi
                    ) {
                        const proizvodiIzMemorije:
                            Proizvod[] =
                            JSON.parse(
                                sacuvaniProizvodi
                            );

                        setProizvodi(
                            proizvodiIzMemorije
                        );
                    }
                } catch (error) {
                    console.log(
                        "Greška pri učitavanju proizvoda:",
                        error
                    );
                } finally {
                    setPodaciUcitani(
                        true
                    );
                }
            };

        ucitajProizvode();
    }, []);

    // Čuvamo proizvode nakon svake
    // promene, ali tek kada je završeno
    // prvo učitavanje iz AsyncStorage-a.
    useEffect(() => {
        if (!podaciUcitani) {
            return;
        }

        const sacuvajProizvode =
            async () => {
                try {
                    await AsyncStorage.setItem(
                        STORAGE_KEY,
                        JSON.stringify(
                            proizvodi
                        )
                    );
                } catch (error) {
                    console.log(
                        "Greška pri čuvanju proizvoda:",
                        error
                    );
                }
            };

        sacuvajProizvode();
    }, [
        proizvodi,
        podaciUcitani,
    ]);

    const dodajProizvod = (
        proizvod: NoviProizvod
    ) => {
        const noviProizvod: Proizvod =
        {
            ...proizvod,
            id: Date.now(),
            dostupno:
                proizvod.zaliha >
                0,
        };

        setProizvodi(
            (trenutni) => [
                ...trenutni,
                noviProizvod,
            ]
        );
    };

    const izmeniProizvod = (
        id: number,
        podaci: IzmenaProizvoda
    ) => {
        setProizvodi(
            (trenutni) =>
                trenutni.map(
                    (proizvod) =>
                        proizvod.id ===
                            id
                            ? {
                                ...proizvod,
                                ...podaci,
                                dostupno:
                                    podaci.zaliha >
                                        0
                                        ? proizvod.dostupno
                                        : false,
                            }
                            : proizvod
                )
        );
    };

    const promeniDostupnost = (
        id: number
    ) => {
        setProizvodi(
            (trenutni) =>
                trenutni.map(
                    (proizvod) => {
                        if (
                            proizvod.id !==
                            id
                        ) {
                            return proizvod;
                        }

                        if (
                            proizvod.zaliha <=
                            0
                        ) {
                            return {
                                ...proizvod,
                                dostupno:
                                    false,
                            };
                        }

                        return {
                            ...proizvod,
                            dostupno:
                                !proizvod.dostupno,
                        };
                    }
                )
        );
    };

    const obrisiProizvod = (
        id: number
    ) => {
        setProizvodi(
            (trenutni) =>
                trenutni.filter(
                    (proizvod) =>
                        proizvod.id !==
                        id
                )
        );
    };

    const smanjiZalihu = (
        id: number,
        kolicina: number
    ) => {
        setProizvodi(
            (trenutni) =>
                trenutni.map(
                    (proizvod) => {
                        if (
                            proizvod.id !==
                            id
                        ) {
                            return proizvod;
                        }

                        const novaZaliha =
                            Math.max(
                                0,
                                proizvod.zaliha -
                                kolicina
                            );

                        return {
                            ...proizvod,
                            zaliha:
                                novaZaliha,
                            dostupno:
                                novaZaliha >
                                    0
                                    ? proizvod.dostupno
                                    : false,
                        };
                    }
                )
        );
    };

    const povecajZalihu = (
        id: number,
        kolicina: number
    ) => {
        setProizvodi(
            (trenutni) =>
                trenutni.map(
                    (proizvod) => {
                        if (
                            proizvod.id !==
                            id
                        ) {
                            return proizvod;
                        }

                        const novaZaliha =
                            proizvod.zaliha +
                            kolicina;

                        return {
                            ...proizvod,
                            zaliha: proizvod.zaliha + kolicina,
                        };
                    }
                )
        );
    };

    const promeniNazivProdavca = (
        stariNaziv: string,
        noviNaziv: string
    ) => {
        setProizvodi(
            (trenutni) =>
                trenutni.map(
                    (proizvod) =>
                        proizvod.prodavac ===
                            stariNaziv
                            ? {
                                ...proizvod,
                                prodavac:
                                    noviNaziv,
                            }
                            : proizvod
                )
        );
    };

    return (
        <ProductContext.Provider
            value={{
                proizvodi,
                dodajProizvod,
                izmeniProizvod,
                promeniDostupnost,
                obrisiProizvod,
                smanjiZalihu,
                povecajZalihu,
                promeniNazivProdavca,
            }}
        >
            {children}
        </ProductContext.Provider>
    );
}

export function useProducts() {
    const context =
        useContext(ProductContext);

    if (!context) {
        throw new Error(
            "useProducts mora biti korišćen unutar ProductProvider-a"
        );
    }

    return context;
}