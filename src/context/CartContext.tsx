import {
    createContext,
    ReactNode,
    useContext,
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

    povecajKolicinu: (id: number) => void;

    smanjiKolicinu: (id: number) => void;

    obrisiIzKorpe: (id: number) => void;

    isprazniKorpu: () => void;
};

const CartContext = createContext<
    CartContextType | undefined
>(undefined);

export function CartProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [korpa, setKorpa] = useState<StavkaKorpe[]>([]);

    // Dodavanje proizvoda u korpu
    const dodajUKorpu = (
        proizvod: Proizvod,
        kolicina: number
    ) => {
        setKorpa((trenutnaKorpa) => {
            const postoji = trenutnaKorpa.find(
                (stavka) => stavka.id === proizvod.id
            );

            // Ako proizvod već postoji,
            // samo povećavamo količinu
            if (postoji) {
                return trenutnaKorpa.map((stavka) =>
                    stavka.id === proizvod.id
                        ? {
                            ...stavka,
                            kolicina:
                                stavka.kolicina + kolicina,
                        }
                        : stavka
                );
            }

            // Ako ne postoji, dodajemo ga
            return [
                ...trenutnaKorpa,
                {
                    ...proizvod,
                    kolicina,
                },
            ];
        });
    };

    // Povećavanje količine za 1
    const povecajKolicinu = (id: number) => {
        setKorpa((trenutnaKorpa) =>
            trenutnaKorpa.map((stavka) =>
                stavka.id === id
                    ? {
                        ...stavka,
                        kolicina: stavka.kolicina + 1,
                    }
                    : stavka
            )
        );
    };

    // Smanjivanje količine za 1
    const smanjiKolicinu = (id: number) => {
        setKorpa((trenutnaKorpa) =>
            trenutnaKorpa.map((stavka) =>
                stavka.id === id && stavka.kolicina > 1
                    ? {
                        ...stavka,
                        kolicina: stavka.kolicina - 1,
                    }
                    : stavka
            )
        );
    };

    // Brisanje proizvoda iz korpe
    const obrisiIzKorpe = (id: number) => {
        setKorpa((trenutnaKorpa) =>
            trenutnaKorpa.filter(
                (stavka) => stavka.id !== id
            )
        );
    };

    // Pražnjenje cele korpe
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
    const context = useContext(CartContext);

    if (context === undefined) {
        throw new Error(
            "useCart mora biti unutar CartProvider-a"
        );
    }

    return context;
}