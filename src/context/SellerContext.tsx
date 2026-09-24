import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";

export type ProdavacProfil = {
    naziv: string;
    vlasnik: string;
    telefon: string;
    email: string;
    adresa: string;
    grad: string;
    opis: string;
};

type SellerContextType = {
    profilProdavca: ProdavacProfil;

    izmeniProfilProdavca: (
        noviProfil: ProdavacProfil
    ) => void;
};

const SellerContext =
    createContext<
        SellerContextType | undefined
    >(undefined);

const STORAGE_KEY =
    "@e_pijaca_prodavac_profil";

const pocetniProfil: ProdavacProfil = {
    naziv: "Gazdinstvo Petrović",
    vlasnik: "Petar Petrović",
    telefon: "",
    email: "",
    adresa: "",
    grad: "Srbija",
    opis:
        "Domaći proizvodi direktno sa gazdinstva.",
};

export function SellerProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [
        profilProdavca,
        setProfilProdavca,
    ] = useState<ProdavacProfil>(
        pocetniProfil
    );

    useEffect(() => {
        const ucitajProfilProdavca =
            async () => {
                try {
                    const sacuvaniProfil =
                        await AsyncStorage.getItem(
                            STORAGE_KEY
                        );

                    if (sacuvaniProfil) {
                        const profilIzMemorije:
                            ProdavacProfil =
                            JSON.parse(
                                sacuvaniProfil
                            );

                        setProfilProdavca(
                            profilIzMemorije
                        );
                    }
                } catch (error) {
                    console.log(
                        "Greška pri učitavanju profila prodavca:",
                        error
                    );
                }
            };

        ucitajProfilProdavca();
    }, []);

    const izmeniProfilProdavca = async (
        noviProfil: ProdavacProfil
    ) => {
        try {
            setProfilProdavca(
                noviProfil
            );

            await AsyncStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(
                    noviProfil
                )
            );
        } catch (error) {
            console.log(
                "Greška pri čuvanju profila prodavca:",
                error
            );
        }
    };

    return (
        <SellerContext.Provider
            value={{
                profilProdavca,
                izmeniProfilProdavca,
            }}
        >
            {children}
        </SellerContext.Provider>
    );
}

export function useSeller() {
    const context =
        useContext(SellerContext);

    if (!context) {
        throw new Error(
            "useSeller mora biti korišćen unutar SellerProvider-a"
        );
    }

    return context;
}