import {
    createContext,
    ReactNode,
    useContext,
    useState,
} from "react";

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
    | "odbijena";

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

    zapocniPripremu: (
        id: number
    ) => void;

    oznaciKaoSpremnu: (
        id: number
    ) => void;

    zavrsiPorudzbinu: (
        id: number
    ) => void;
};

const OrderContext =
    createContext<OrderContextType | null>(
        null
    );

export function OrderProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [porudzbine, setPorudzbine] =
        useState<Porudzbina[]>([]);

    const dodajPorudzbinu = (
        novaPorudzbina: NovaPorudzbina
    ) => {
        const porudzbina: Porudzbina = {
            ...novaPorudzbina,

            id:
                Date.now() +
                Math.floor(Math.random() * 10000),

            status: "na_cekanju",

            datum:
                new Date().toLocaleString("sr-RS"),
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
        promeniStatusPorudzbine(
            id,
            "odbijena"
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

    return (
        <OrderContext.Provider
            value={{
                porudzbine,

                dodajPorudzbinu,
                promeniStatusPorudzbine,

                prihvatiPorudzbinu,
                odbijPorudzbinu,

                zapocniPripremu,
                oznaciKaoSpremnu,
                zavrsiPorudzbinu,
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