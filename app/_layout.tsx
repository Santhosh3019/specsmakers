import { Stack } from 'expo-router';
import { CartProvider } from '../context/CartContext';
import { Colors } from '../constants/Colors';

export default function RootLayout() {
  return (
    <CartProvider>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: Colors.primary,
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Specsmaker', headerShown: false }} />
        <Stack.Screen name="product-listing" options={{ headerShown: false }} />
        <Stack.Screen name="product-details" options={{ headerShown: false }} />
        <Stack.Screen name="virtual-try-on" options={{ headerShown: false }} />
        <Stack.Screen name="lens-selection" options={{ headerShown: false }} />
        <Stack.Screen name="cart" options={{ headerShown: false }} />
        <Stack.Screen name="checkout" options={{ headerShown: false }} />
        <Stack.Screen name="showroom-booking" options={{ headerShown: false }} />
        {/* All screens use custom headers */}
      </Stack>
    </CartProvider>
  );
}
