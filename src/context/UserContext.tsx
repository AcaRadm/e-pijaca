import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";

export type KupacProfil = {
    ime: string;
    prezime: string;
    telefon: string;
    adresa: string;
    grad: string;
};

type UserContextType = {
    profil: KupacProfil;

    izmeniProfil: (
        noviProfil: KupacProfil
    ) => void;
};

const UserContext =
    createContext<
        UserContextType | undefined
    >(undefined);

const STORAGE_KEY =
    "@e_pijaca_kupac_profil";

const pocetniProfil: KupacProfil = {
    ime: "",
    prezime: "",
    telefon: "",
    adresa: "",
    grad: "",
};

export function UserProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [profil, setProfil] =
        useState<KupacProfil>(
            pocetniProfil
        );

    useEffect(() => {
        const ucitajProfil = async () => {
            try {
                const sacuvaniProfil =
                    await AsyncStorage.getItem(
                        STORAGE_KEY
                    );

                if (sacuvaniProfil) {
                    const profilIzMemorije:
                        KupacProfil =
                        JSON.parse(
                            sacuvaniProfil
                        );

                    setProfil(
                        profilIzMemorije
                    );
                }
            } catch (error) {
                console.log(
                    "Greška pri učitavanju profila:",
                    error
                );
            }
        };

        ucitajProfil();
    }, []);

    const izmeniProfil = async (
        noviProfil: KupacProfil
    ) => {
        try {
            setProfil(noviProfil);

            await AsyncStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(
                    noviProfil
                )
            );
        } catch (error) {
            console.log(
                "Greška pri čuvanju profila:",
                error
            );
        }
    };

    return (
        <UserContext.Provider
            value={{
                profil,
                izmeniProfil,
            }}
        >
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const context =
        useContext(UserContext);

    if (!context) {
        throw new Error(
            "useUser mora biti korišćen unutar UserProvider-a"
        );
    }

    return context;
}