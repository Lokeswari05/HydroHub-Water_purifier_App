import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: 'HydroHub' }}
      />

      <Stack.Screen
        name="products"
        options={{ title: 'Products' }}
      />

      <Stack.Screen
        name="cart"
        options={{ title: 'Cart' }}
      />

      <Stack.Screen
        name="profile"
        options={{ title: 'Profile' }}
      />
    </Stack>
  );
}