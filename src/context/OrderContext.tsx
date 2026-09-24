import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";

import { useProducts } from "./ProductContext";

export type StavkaPorudzbine = {
    id: number;
    naziv: string;
    prodavac: string;
    cena: number;
    jedinica: string;
    emoji: string;
    kolicina: number;
};

export type StatusPorudzbine =
    | "na_cekanju"
    | "prihvacena"
    | "u_pripremi"
    | "spremna"
    | "zavrsena"
    | "odbijena"
    | "otkazana";

export type Porudzbina = {
    id: number;

    prodavac: string;

    ime: string;
    telefon: string;
    adresa: string;
    napomena: string;

    proizvodi: StavkaPorudzbine[];

    ukupnaCena: number;

    placanje: string;

    status: StatusPorudzbine;

    datum: string;
};

type NovaPorudzbina = {
    prodavac: string;

    ime: string;
    telefon: string;
    adresa: string;
    napomena: string;

    proizvodi: StavkaPorudzbine[];

    ukupnaCena: number;

    placanje: string;
};

type OrderContextType = {
    porudzbine: Porudzbina[];

    dodajPorudzbinu: (
        porudzbina: NovaPorudzbina
    ) => void;

    promeniStatusPorudzbine: (
        id: number,
        status: StatusPorudzbine
    ) => void;

    prihvatiPorudzbinu: (
        id: number
    ) => void;

    odbijPorudzbinu: (
        id: number
    ) => void;

    otkaziPorudzbinu: (
        id: number
    ) => void;

    zapocniPripremu: (
        id: number
    ) => void;

    oznaciKaoSpremnu: (
        id: number
    ) => void;

    zavrsiPorudzbinu: (
        id: number
    ) => void;

    promeniNazivProdavcaUPorudzbinama: (
        stariNaziv: string,
        noviNaziv: string
    ) => void;
};

const OrderContext =
    createContext<OrderContextType | null>(
        null
    );

const STORAGE_KEY =
    "@e_pijaca_porudzbine";

export function OrderProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [porudzbine, setPorudzbine] =
        useState<Porudzbina[]>([]);

    const [
        podaciUcitani,
        setPodaciUcitani,
    ] = useState(false);

    const { povecajZalihu } =
        useProducts();

    // Učitavanje porudžbina iz
    // AsyncStorage-a pri pokretanju.
    useEffect(() => {
        const ucitajPorudzbine =
            async () => {
                try {
                    const sacuvanePorudzbine =
                        await AsyncStorage.getItem(
                            STORAGE_KEY
                        );

                    if (
                        sacuvanePorudzbine
                    ) {
                        const porudzbineIzMemorije:
                            Porudzbina[] =
                            JSON.parse(
                                sacuvanePorudzbine
                            );

                        setPorudzbine(
                            porudzbineIzMemorije
                        );
                    }
                } catch (error) {
                    console.log(
                        "Greška pri učitavanju porudžbina:",
                        error
                    );
                } finally {
                    setPodaciUcitani(
                        true
                    );
                }
            };

        ucitajPorudzbine();
    }, []);

    // Svaku promenu porudžbina čuvamo,
    // ali tek nakon prvog učitavanja.
    useEffect(() => {
        if (!podaciUcitani) {
            return;
        }

        const sacuvajPorudzbine =
            async () => {
                try {
                    await AsyncStorage.setItem(
                        STORAGE_KEY,
                        JSON.stringify(
                            porudzbine
                        )
                    );
                } catch (error) {
                    console.log(
                        "Greška pri čuvanju porudžbina:",
                        error
                    );
                }
            };

        sacuvajPorudzbine();
    }, [
        porudzbine,
        podaciUcitani,
    ]);

    const dodajPorudzbinu = (
        novaPorudzbina: NovaPorudzbina
    ) => {
        const porudzbina: Porudzbina = {
            ...novaPorudzbina,

            id:
                Date.now() +
                Math.floor(
                    Math.random() * 10000
                ),

            status: "na_cekanju",

            datum:
                new Date().toLocaleString(
                    "sr-RS"
                ),
        };

        setPorudzbine((trenutne) => [
            porudzbina,
            ...trenutne,
        ]);
    };

    const promeniStatusPorudzbine = (
        id: number,
        status: StatusPorudzbine
    ) => {
        setPorudzbine((trenutne) =>
            trenutne.map((porudzbina) =>
                porudzbina.id === id
                    ? {
                        ...porudzbina,
                        status,
                    }
                    : porudzbina
            )
        );
    };

    const prihvatiPorudzbinu = (
        id: number
    ) => {
        promeniStatusPorudzbine(
            id,
            "prihvacena"
        );
    };

    const odbijPorudzbinu = (
        id: number
    ) => {
        const porudzbina =
            porudzbine.find(
                (stavka) =>
                    stavka.id === id
            );

        if (!porudzbina) {
            return;
        }

        if (
            porudzbina.status !==
            "na_cekanju"
        ) {
            return;
        }

        porudzbina.proizvodi.forEach(
            (proizvod) => {
                povecajZalihu(
                    proizvod.id,
                    proizvod.kolicina
                );
            }
        );

        promeniStatusPorudzbine(
            id,
            "odbijena"
        );
    };

    const otkaziPorudzbinu = (
        id: number
    ) => {
        const porudzbina =
            porudzbine.find(
                (stavka) =>
                    stavka.id === id
            );

        if (!porudzbina) {
            return;
        }

        if (
            porudzbina.status !==
            "na_cekanju"
        ) {
            return;
        }

        porudzbina.proizvodi.forEach(
            (proizvod) => {
                povecajZalihu(
                    proizvod.id,
                    proizvod.kolicina
                );
            }
        );

        promeniStatusPorudzbine(
            id,
            "otkazana"
        );
    };

    const zapocniPripremu = (
        id: number
    ) => {
        promeniStatusPorudzbine(
            id,
            "u_pripremi"
        );
    };

    const oznaciKaoSpremnu = (
        id: number
    ) => {
        promeniStatusPorudzbine(
            id,
            "spremna"
        );
    };

    const zavrsiPorudzbinu = (
        id: number
    ) => {
        promeniStatusPorudzbine(
            id,
            "zavrsena"
        );
    };

    const promeniNazivProdavcaUPorudzbinama = (
        stariNaziv: string,
        noviNaziv: string
    ) => {
        setPorudzbine((trenutne) =>
            trenutne.map((porudzbina) =>
                porudzbina.prodavac ===
                    stariNaziv
                    ? {
                        ...porudzbina,
                        prodavac:
                            noviNaziv,
                        proizvodi:
                            porudzbina.proizvodi.map(
                                (
                                    proizvod
                                ) => ({
                                    ...proizvod,
                                    prodavac:
                                        noviNaziv,
                                })
                            ),
                    }
                    : porudzbina
            )
        );
    };

    return (
        <OrderContext.Provider
            value={{
                porudzbine,

                dodajPorudzbinu,
                promeniStatusPorudzbine,

                prihvatiPorudzbinu,
                odbijPorudzbinu,
                otkaziPorudzbinu,

                zapocniPripremu,
                oznaciKaoSpremnu,
                zavrsiPorudzbinu,

                promeniNazivProdavcaUPorudzbinama,
            }}
        >
            {children}
        </OrderContext.Provider>
    );
}

export function useOrders() {
    const context =
        useContext(OrderContext);

    if (!context) {
        throw new Error(
            "useOrders mora biti korišćen unutar OrderProvider-a."
        );
    }

    return context;
}