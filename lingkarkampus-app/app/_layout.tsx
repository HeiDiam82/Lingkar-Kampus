import { Stack, router, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LoadingState } from '@/components/LoadingState';
import { AuthProvider, useAuth } from '@/constants/auth';
import { Colors } from '@/constants/colors';

function RootNavigator() {
  const { session, isLoading } = useAuth();
  const segments = useSegments();

  useEffect(() => {
    if (isLoading) {
      return;
    }

    const onLoginRoute = segments[0] === 'login';

    if (!session && !onLoginRoute) {
      router.replace('/login');
    } else if (session && onLoginRoute) {
      router.replace('/(tabs)');
    }
  }, [session, isLoading, segments]);

  if (isLoading) {
    return <LoadingState message="Memeriksa sesi login..." />;
  }

  return (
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
      <Stack.Screen name="login" options={{ headerShown: false }} />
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
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
