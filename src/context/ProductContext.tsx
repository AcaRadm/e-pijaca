import {
    createContext,
    ReactNode,
    useContext,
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
};

type NoviProizvod = {
    naziv: string;
    prodavac: string;
    cena: number;
    jedinica: string;
    emoji: string;
    kategorija: string;
    opis: string;
};

type IzmenaProizvoda = {
    naziv: string;
    cena: number;
    jedinica: string;
    emoji: string;
    kategorija: string;
    opis: string;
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
};

const ProductContext = createContext<
    ProductContextType | undefined
>(undefined);

const pocetniProizvodi: Proizvod[] = [
    {
        id: 1,
        naziv: "Domaći paradajz",
        prodavac: "Gazdinstvo Petrović",
        cena: 180,
        jedinica: "kg",
        emoji: "🍅",
        kategorija: "Povrće",
        opis:
            "Svež domaći paradajz direktno sa gazdinstva.",
        dostupno: true,
    },
    {
        id: 2,
        naziv: "Domaće jabuke",
        prodavac: "Farma Jovanović",
        cena: 150,
        jedinica: "kg",
        emoji: "🍏",
        kategorija: "Voće",
        opis:
            "Sočne domaće jabuke.",
        dostupno: true,
    },
    {
        id: 3,
        naziv: "Sveža jaja",
        prodavac: "Gazdinstvo Nikolić",
        cena: 250,
        jedinica: "10 kom",
        emoji: "🥚",
        kategorija: "Jaja",
        opis:
            "Sveža domaća jaja.",
        dostupno: true,
    },
    {
        id: 4,
        naziv: "Mladi krompir",
        prodavac: "Gazdinstvo Petrović",
        cena: 120,
        jedinica: "kg",
        emoji: "🥔",
        kategorija: "Povrće",
        opis:
            "Mladi domaći krompir.",
        dostupno: true,
    },
    {
        id: 5,
        naziv: "Domaće jagode",
        prodavac: "Gazdinstvo Petrović",
        cena: 350,
        jedinica: "kg",
        emoji: "🍓",
        kategorija: "Voće",
        opis:
            "Sveže i slatke domaće jagode.",
        dostupno: false,
    },
    {
        id: 6,
        naziv: "Domaće mleko",
        prodavac: "Gazdinstvo Stojanović",
        cena: 160,
        jedinica: "l",
        emoji: "🥛",
        kategorija: "Mlečni proizvodi",
        opis:
            "Sveže domaće mleko.",
        dostupno: true,
    },
    {
        id: 7,
        naziv: "Domaći sir",
        prodavac: "Gazdinstvo Stojanović",
        cena: 850,
        jedinica: "kg",
        emoji: "🧀",
        kategorija: "Mlečni proizvodi",
        opis:
            "Tradicionalni domaći sir.",
        dostupno: true,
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

    const dodajProizvod = (
        proizvod: NoviProizvod
    ) => {
        const noviProizvod: Proizvod = {
            ...proizvod,
            id: Date.now(),
            dostupno: true,
        };

        setProizvodi(
            (trenutniProizvodi) => [
                ...trenutniProizvodi,
                noviProizvod,
            ]
        );
    };

    const izmeniProizvod = (
        id: number,
        podaci: IzmenaProizvoda
    ) => {
        setProizvodi(
            (trenutniProizvodi) =>
                trenutniProizvodi.map(
                    (proizvod) =>
                        proizvod.id === id
                            ? {
                                ...proizvod,
                                ...podaci,
                            }
                            : proizvod
                )
        );
    };

    const promeniDostupnost = (
        id: number
    ) => {
        setProizvodi(
            (trenutniProizvodi) =>
                trenutniProizvodi.map(
                    (proizvod) =>
                        proizvod.id === id
                            ? {
                                ...proizvod,
                                dostupno:
                                    !proizvod.dostupno,
                            }
                            : proizvod
                )
        );
    };

    const obrisiProizvod = (
        id: number
    ) => {
        setProizvodi(
            (trenutniProizvodi) =>
                trenutniProizvodi.filter(
                    (proizvod) =>
                        proizvod.id !== id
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
            }}
        >
            {children}
        </ProductContext.Provider>
    );
}

export function useProducts() {
    const context =
        useContext(ProductContext);

    if (context === undefined) {
        throw new Error(
            "useProducts mora biti unutar ProductProvider-a"
        );
    }

    return context;
}