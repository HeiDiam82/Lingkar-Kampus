import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useAuth } from '@/constants/auth';
import { Colors } from '@/constants/colors';

type AuthMode = 'login' | 'register';

export default function LoginScreen() {
  const { signIn, signUp } = useAuth();

  const [mode, setMode] = useState<AuthMode>('login');
  const [nama, setNama] = useState('');
  const [kampusJurusan, setKampusJurusan] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const handleFillDemo = (demoEmail: string, demoPassword: string) => {
    setMode('login');
    setEmail(demoEmail);
    setPassword(demoPassword);
    setErrorText(null);
  };

  const handleSubmit = async () => {
    setErrorText(null);
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !password) {
      setErrorText('Email dan password wajib diisi.');
      return;
    }

    if (mode === 'register') {
      if (!nama.trim()) {
        setErrorText('Nama lengkap wajib diisi untuk mendaftar.');
        return;
      }
      if (password.length < 6) {
        setErrorText('Password minimal 6 karakter.');
        return;
      }
    }

    setSubmitting(true);
    try {
      if (mode === 'login') {
        await signIn(trimmedEmail, password);
      } else {
        await signUp({
          nama: nama.trim(),
          email: trimmedEmail,
          password,
          kampus_jurusan: kampusJurusan.trim() || 'Mahasiswa UNDIP',
        });
      }
    } catch (error) {
      const msg =
        error instanceof Error
          ? error.message
          : 'Gagal melakukan autentikasi. Periksa koneksi Anda.';
      setErrorText(msg);
      if (Platform.OS !== 'web') {
        Alert.alert(
          mode === 'login' ? 'Login Gagal' : 'Registrasi Gagal',
          msg
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.brandSection}>
          <View style={styles.logoCircle}>
            <Ionicons name="compass" size={38} color="#FFFFFF" />
          </View>
          <Text style={styles.appTitle}>LingkarKampus</Text>
          <Text style={styles.appSubtitle}>
            Direktori Jasa Teknis Kuliah & Kebutuhan Harian Anak Kos UNDIP
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.segmentRow}>
            <Pressable
              onPress={() => {
                setMode('login');
                setErrorText(null);
              }}
              style={[
                styles.segmentButton,
                mode === 'login' && styles.segmentButtonActive,
              ]}
            >
              <Text
                style={[
                  styles.segmentText,
                  mode === 'login' && styles.segmentTextActive,
                ]}
              >
                Masuk
              </Text>
            </Pressable>
            <Pressable
              onPress={() => {
                setMode('register');
                setErrorText(null);
              }}
              style={[
                styles.segmentButton,
                mode === 'register' && styles.segmentButtonActive,
              ]}
            >
              <Text
                style={[
                  styles.segmentText,
                  mode === 'register' && styles.segmentTextActive,
                ]}
              >
                Daftar Akun
              </Text>
            </Pressable>
          </View>

          {errorText ? (
            <View style={styles.errorBox}>
              <Ionicons
                name="alert-circle-outline"
                size={18}
                color={Colors.danger}
              />
              <Text style={styles.errorBoxText}>{errorText}</Text>
            </View>
          ) : null}

          {mode === 'register' ? (
            <>
              <Text style={styles.label}>Nama Lengkap</Text>
              <View style={styles.inputWrap}>
                <Ionicons
                  name="person-outline"
                  size={18}
                  color={Colors.textMuted}
                />
                <TextInput
                  value={nama}
                  onChangeText={setNama}
                  placeholder="Contoh: Farrel Adhi"
                  placeholderTextColor={Colors.textMuted}
                  style={styles.input}
                />
              </View>

              <Text style={styles.label}>Kampus / Jurusan (Opsional)</Text>
              <View style={styles.inputWrap}>
                <Ionicons
                  name="school-outline"
                  size={18}
                  color={Colors.textMuted}
                />
                <TextInput
                  value={kampusJurusan}
                  onChangeText={setKampusJurusan}
                  placeholder="Contoh: Teknik Komputer - UNDIP"
                  placeholderTextColor={Colors.textMuted}
                  style={styles.input}
                />
              </View>
            </>
          ) : null}

          <Text style={styles.label}>Email</Text>
          <View style={styles.inputWrap}>
            <Ionicons name="mail-outline" size={18} color={Colors.textMuted} />
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="mahasiswa@undip.ac.id"
              placeholderTextColor={Colors.textMuted}
              autoCapitalize="none"
              keyboardType="email-address"
              autoCorrect={false}
              style={styles.input}
            />
          </View>

          <Text style={styles.label}>Password</Text>
          <View style={styles.inputWrap}>
            <Ionicons
              name="lock-closed-outline"
              size={18}
              color={Colors.textMuted}
            />
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Minimal 6 karakter"
              placeholderTextColor={Colors.textMuted}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              style={styles.input}
            />
            <Pressable
              onPress={() => setShowPassword((prev) => !prev)}
              hitSlop={8}
            >
              <Ionicons
                name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                size={18}
                color={Colors.textMuted}
              />
            </Pressable>
          </View>

          <Pressable
            onPress={() => void handleSubmit()}
            disabled={submitting}
            style={({ pressed }) => [
              styles.submitButton,
              submitting && styles.submitDisabled,
              pressed && !submitting && styles.buttonPressed,
            ]}
          >
            {submitting ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Ionicons
                  name={
                    mode === 'login' ? 'log-in-outline' : 'person-add-outline'
                  }
                  size={20}
                  color="#FFFFFF"
                />
                <Text style={styles.submitButtonText}>
                  {mode === 'login' ? 'Masuk Sekarang' : 'Buat Akun'}
                </Text>
              </>
            )}
          </Pressable>
        </View>

        <View style={styles.demoCard}>
          <Text style={styles.demoTitle}>Akun Demo (Ketuk untuk Isi Cepat)</Text>
          <View style={styles.demoButtonsRow}>
            <Pressable
              onPress={() =>
                handleFillDemo('mahasiswa@undip.ac.id', 'mahasiswa123')
              }
              style={({ pressed }) => [
                styles.demoChip,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.demoChipLabel}>Mahasiswa UNDIP</Text>
              <Text style={styles.demoChipEmail}>mahasiswa@undip.ac.id</Text>
            </Pressable>

            <Pressable
              onPress={() =>
                handleFillDemo('kos@lingkarkampus.id', 'kos12345')
              }
              style={({ pressed }) => [
                styles.demoChip,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.demoChipLabel}>Anak Kos</Text>
              <Text style={styles.demoChipEmail}>kos@lingkarkampus.id</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    gap: 18,
  },
  brandSection: {
    alignItems: 'center',
    gap: 8,
  },
  logoCircle: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: Colors.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },
  appTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  appSubtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: Colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: 12,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 10,
    elevation: 2,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  segmentRow: {
    flexDirection: 'row',
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 4,
    marginBottom: 4,
  },
  segmentButton: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 9,
    alignItems: 'center',
  },
  segmentButtonActive: {
    backgroundColor: Colors.primary,
  },
  segmentText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  segmentTextActive: {
    color: '#FFFFFF',
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.dangerSoft,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
  },
  errorBoxText: {
    flex: 1,
    fontSize: 13,
    color: Colors.danger,
    fontWeight: '600',
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 2,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: Colors.textPrimary,
    paddingVertical: 0,
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 8,
  },
  submitDisabled: {
    opacity: 0.7,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  demoCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 10,
  },
  demoTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  demoButtonsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  demoChip: {
    flex: 1,
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 9,
    borderRadius: 12,
    gap: 2,
  },
  demoChipLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  demoChipEmail: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  buttonPressed: {
    opacity: 0.85,
  },
});
