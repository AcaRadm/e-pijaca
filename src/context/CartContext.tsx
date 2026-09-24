import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";

type Proizvod = {
    id: number;
    naziv: string;
    prodavac: string;
    cena: number;
    jedinica: string;
    emoji: string;
};

type StavkaKorpe = Proizvod & {
    kolicina: number;
};

type CartContextType = {
    korpa: StavkaKorpe[];

    dodajUKorpu: (
        proizvod: Proizvod,
        kolicina: number
    ) => void;

    povecajKolicinu: (
        id: number
    ) => void;

    smanjiKolicinu: (
        id: number
    ) => void;

    obrisiIzKorpe: (
        id: number
    ) => void;

    isprazniKorpu: () => void;
};

const CartContext =
    createContext<
        CartContextType | undefined
    >(undefined);

const STORAGE_KEY =
    "@e_pijaca_korpa";

export function CartProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [korpa, setKorpa] =
        useState<StavkaKorpe[]>([]);

    const [
        podaciUcitani,
        setPodaciUcitani,
    ] = useState(false);

    // Učitavanje korpe pri
    // pokretanju aplikacije
    useEffect(() => {
        const ucitajKorpu =
            async () => {
                try {
                    const sacuvanaKorpa =
                        await AsyncStorage.getItem(
                            STORAGE_KEY
                        );

                    if (sacuvanaKorpa) {
                        const korpaIzMemorije:
                            StavkaKorpe[] =
                            JSON.parse(
                                sacuvanaKorpa
                            );

                        setKorpa(
                            korpaIzMemorije
                        );
                    }
                } catch (error) {
                    console.log(
                        "Greška pri učitavanju korpe:",
                        error
                    );
                } finally {
                    setPodaciUcitani(
                        true
                    );
                }
            };

        ucitajKorpu();
    }, []);

    // Čuvanje korpe nakon svake promene
    useEffect(() => {
        if (!podaciUcitani) {
            return;
        }

        const sacuvajKorpu =
            async () => {
                try {
                    await AsyncStorage.setItem(
                        STORAGE_KEY,
                        JSON.stringify(
                            korpa
                        )
                    );
                } catch (error) {
                    console.log(
                        "Greška pri čuvanju korpe:",
                        error
                    );
                }
            };

        sacuvajKorpu();
    }, [
        korpa,
        podaciUcitani,
    ]);

    const dodajUKorpu = (
        proizvod: Proizvod,
        kolicina: number
    ) => {
        setKorpa(
            (trenutnaKorpa) => {
                const postoji =
                    trenutnaKorpa.find(
                        (stavka) =>
                            stavka.id ===
                            proizvod.id
                    );

                if (postoji) {
                    return trenutnaKorpa.map(
                        (stavka) =>
                            stavka.id ===
                                proizvod.id
                                ? {
                                    ...stavka,
                                    kolicina:
                                        stavka.kolicina +
                                        kolicina,
                                }
                                : stavka
                    );
                }

                return [
                    ...trenutnaKorpa,
                    {
                        ...proizvod,
                        kolicina,
                    },
                ];
            }
        );
    };

    const povecajKolicinu = (
        id: number
    ) => {
        setKorpa(
            (trenutnaKorpa) =>
                trenutnaKorpa.map(
                    (stavka) =>
                        stavka.id === id
                            ? {
                                ...stavka,
                                kolicina:
                                    stavka.kolicina +
                                    1,
                            }
                            : stavka
                )
        );
    };

    const smanjiKolicinu = (
        id: number
    ) => {
        setKorpa(
            (trenutnaKorpa) =>
                trenutnaKorpa.map(
                    (stavka) =>
                        stavka.id ===
                            id &&
                            stavka.kolicina >
                            1
                            ? {
                                ...stavka,
                                kolicina:
                                    stavka.kolicina -
                                    1,
                            }
                            : stavka
                )
        );
    };

    const obrisiIzKorpe = (
        id: number
    ) => {
        setKorpa(
            (trenutnaKorpa) =>
                trenutnaKorpa.filter(
                    (stavka) =>
                        stavka.id !==
                        id
                )
        );
    };

    const isprazniKorpu = () => {
        setKorpa([]);
    };

    return (
        <CartContext.Provider
            value={{
                korpa,
                dodajUKorpu,
                povecajKolicinu,
                smanjiKolicinu,
                obrisiIzKorpe,
                isprazniKorpu,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context =
        useContext(CartContext);

    if (
        context === undefined
    ) {
        throw new Error(
            "useCart mora biti unutar CartProvider-a"
        );
    }

    return context;
}