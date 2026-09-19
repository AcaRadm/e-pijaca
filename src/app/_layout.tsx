import { Stack } from "expo-router";

import { CartProvider } from "../context/CartContext";
import { OrderProvider } from "../context/OrderContext";
import { ProductProvider } from "../context/ProductContext";

export default function RootLayout() {
  return (
    <ProductProvider>
      <CartProvider>
        <OrderProvider>
          <Stack
            screenOptions={{
              headerShown: false,
            }}
          >
            <Stack.Screen name="index" />
            <Stack.Screen name="uvod" />

            {/* KUPAC */}
            <Stack.Screen name="kupac" />
            <Stack.Screen name="pretraga" />
            <Stack.Screen name="proizvod" />
            <Stack.Screen name="korpa" />
            <Stack.Screen name="profil" />
            <Stack.Screen name="porucivanje" />
            <Stack.Screen name="uspesna-porudzbina" />
            <Stack.Screen name="moje-porudzbine" />

            {/* PRODAVAC */}
            <Stack.Screen name="prodavac" />
            <Stack.Screen name="prodavac-proizvodi" />
            <Stack.Screen name="prodavac-porudzbine" />
            <Stack.Screen name="dodaj-proizvod" />
            <Stack.Screen name="izmeni-proizvod" />
            <Stack.Screen name="prodavac-istorija" />
            <Stack.Screen name="prodavac-profil" />
          </Stack>
        </OrderProvider>
      </CartProvider>
    </ProductProvider>
  );
}