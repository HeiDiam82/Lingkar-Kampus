import { Stack, router, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppSplashScreen } from '@/components/AppSplashScreen';
import { AuthProvider, useAuth } from '@/constants/auth';
import { Colors } from '@/constants/colors';

void SplashScreen.preventAutoHideAsync().catch(() => {});

function RootNavigator() {
  const { session, isLoading } = useAuth();
  const segments = useSegments();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    void SplashScreen.hideAsync().catch(() => {});
  }, []);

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

  return (
    <View style={{ flex: 1 }}>
      <StatusBar style={showSplash ? 'light' : 'dark'} />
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

      {showSplash ? (
        <AppSplashScreen
          ready={!isLoading}
          onFinish={() => setShowSplash(false)}
        />
      ) : null}
    </View>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
