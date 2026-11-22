import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Colors } from '@/constants/colors';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: Colors.surface,
          },
          headerTintColor: Colors.textPrimary,
          headerTitleStyle: {
            fontWeight: '700',
          },
          headerShadowVisible: false,
          headerBackTitle: 'Kembali',
          contentStyle: {
            backgroundColor: Colors.background,
          },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="detail-teknis/[id]"
          options={{
            title: 'Detail Jasa Teknis',
          }}
        />
        <Stack.Screen
          name="detail-harian/[id]"
          options={{
            title: 'Detail Kebutuhan Kos',
          }}
        />
      </Stack>
    </SafeAreaProvider>
  );
}
