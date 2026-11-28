import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  LocationPickerModal,
  type SelectedLocationResult,
} from '@/components/LocationPickerModal';
import { SuggestPlaceModal } from '@/components/SuggestPlaceModal';
import { openExternalUrl } from '@/constants/api';
import { useAuth } from '@/constants/auth';
import { Colors } from '@/constants/colors';
import { buildGoogleMapsPinUrl } from '@/constants/location';
import {
  APP_INFO,
  DEFAULT_USER_PROFILE,
  loadUserProfile,
  saveUserProfile,
  type UserProfile,
} from '@/constants/profile';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return 'LK';
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function resolveAssetUri(asset: ImagePicker.ImagePickerAsset): string {
  if (asset.base64 && asset.base64.length < 500_000) {
    const mimeType = asset.mimeType || 'image/jpeg';
    return `data:${mimeType};base64,${asset.base64}`;
  }
  return asset.uri;
}

export default function ProfileScreen() {
  const { session, signOut } = useAuth();
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_USER_PROFILE);
  const [draft, setDraft] = useState<UserProfile>(DEFAULT_USER_PROFILE);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [suggestModalVisible, setSuggestModalVisible] = useState(false);
  const [locationModalVisible, setLocationModalVisible] = useState(false);

  useEffect(() => {
    let active = true;
    void loadUserProfile().then((stored) => {
      if (active) {
        setProfile(stored);
        setDraft(stored);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const persistAvatar = async (nextUri: string | null) => {
    const updated: UserProfile = {
      ...profile,
      avatarUri: nextUri,
    };
    setProfile(updated);
    setDraft((prev) => ({ ...prev, avatarUri: nextUri }));
    try {
      await saveUserProfile(updated);
    } catch {
      Alert.alert(
        'Gagal Menyimpan',
        'Tidak dapat menyimpan foto profil di perangkat.'
      );
    }
  };

  const pickFromLibrary = async () => {
    if (Platform.OS !== 'web') {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Izin Galeri Ditolak',
          'Aktifkan izin galeri foto di pengaturan perangkat untuk mengganti foto profil.'
        );
        return;
      }
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
      base64: true,
    });

    if (!result.canceled && result.assets[0]) {
      await persistAvatar(resolveAssetUri(result.assets[0]));
    }
  };

  const takePhotoWithCamera = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Izin Kamera Ditolak',
        'Aktifkan izin kamera di pengaturan perangkat untuk mengambil foto profil.'
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
      base64: true,
    });

    if (!result.canceled && result.assets[0]) {
      await persistAvatar(resolveAssetUri(result.assets[0]));
    }
  };

  const handleAvatarPress = () => {
    if (Platform.OS === 'web') {
      void pickFromLibrary();
      return;
    }

    const buttons: {
      text: string;
      style?: 'default' | 'cancel' | 'destructive';
      onPress?: () => void;
    }[] = [
      {
        text: 'Pilih dari Galeri',
        onPress: () => void pickFromLibrary(),
      },
      {
        text: 'Ambil dari Kamera',
        onPress: () => void takePhotoWithCamera(),
      },
    ];

    if (profile.avatarUri) {
      buttons.push({
        text: 'Hapus Foto',
        style: 'destructive',
        onPress: () => void persistAvatar(null),
      });
    }

    buttons.push({ text: 'Batal', style: 'cancel' });

    Alert.alert('Foto Profil', 'Pilih sumber foto profil Anda', buttons);
  };

  const handleStartEdit = () => {
    setDraft(profile);
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setDraft(profile);
    setIsEditing(false);
  };

  const handleSaveProfile = async () => {
    const trimmedName = draft.nama.trim();
    if (!trimmedName) {
      Alert.alert('Nama Wajib Diisi', 'Mohon isi nama pengguna terlebih dahulu.');
      return;
    }

    const updated: UserProfile = {
      nama: trimmedName,
      kampusJurusan: draft.kampusJurusan.trim() || 'Mahasiswa',
      areaKos: draft.areaKos.trim() || 'Sekitar Kampus',
      kosLat: draft.kosLat,
      kosLng: draft.kosLng,
      noHp: draft.noHp.trim(),
      avatarUri: profile.avatarUri,
      utamakanAntarJemput: profile.utamakanAntarJemput,
    };

    setSaving(true);
    try {
      await saveUserProfile(updated);
      setProfile(updated);
      setDraft(updated);
      setIsEditing(false);
      Alert.alert('Profil Tersimpan', 'Data profil pengguna berhasil diperbarui.');
    } catch {
      Alert.alert('Gagal Menyimpan', 'Tidak dapat menyimpan data profil di perangkat.');
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmLocation = async ({
    address,
    lat,
    lng,
  }: SelectedLocationResult) => {
    const updated: UserProfile = {
      ...profile,
      areaKos: address,
      kosLat: lat,
      kosLng: lng,
    };
    setProfile(updated);
    setDraft((prev) => ({
      ...prev,
      areaKos: address,
      kosLat: lat,
      kosLng: lng,
    }));
    try {
      await saveUserProfile(updated);
    } catch {
      Alert.alert(
        'Gagal Menyimpan',
        'Tidak dapat menyimpan titik lokasi kos di perangkat.'
      );
    }
  };

  const handleToggleDeliveryPreference = async (value: boolean) => {
    const updated: UserProfile = {
      ...profile,
      utamakanAntarJemput: value,
    };
    setProfile(updated);
    setDraft(updated);
    try {
      await saveUserProfile(updated);
    } catch {
      Alert.alert('Gagal Menyimpan', 'Tidak dapat menyimpan preferensi.');
    }
  };

  const handleOpenSavedKosPin = () => {
    if (profile.kosLat === null || profile.kosLng === null) {
      return;
    }
    void openExternalUrl(
      buildGoogleMapsPinUrl(profile.kosLat, profile.kosLng),
      'Google Maps Tidak Dapat Dibuka'
    );
  };

  const handleOpenGitHub = () => {
    void openExternalUrl(APP_INFO.githubUrl, 'Tidak Dapat Membuka GitHub');
  };

  const handleLogout = () => {
    if (Platform.OS === 'web') {
      void signOut();
      return;
    }

    Alert.alert('Keluar Akun', 'Apakah Anda yakin ingin keluar dari akun ini?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Keluar',
        style: 'destructive',
        onPress: () => void signOut(),
      },
    ]);
  };

  const hasSavedPin = profile.kosLat !== null && profile.kosLng !== null;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.card}>
        <View style={styles.sectionHeader}>
          <Text style={styles.cardTitle}>Profil Pengguna</Text>
          {!isEditing ? (
            <Pressable
              onPress={handleStartEdit}
              style={({ pressed }) => [
                styles.editPillButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Ionicons name="create-outline" size={15} color={Colors.primaryDark} />
              <Text style={styles.editPillText}>Edit Profil</Text>
            </Pressable>
          ) : null}
        </View>

        <View style={styles.profileHeader}>
          <Pressable
            onPress={handleAvatarPress}
            style={({ pressed }) => [
              styles.avatarPressable,
              pressed && styles.buttonPressed,
            ]}
            accessibilityLabel="Ubah foto profil"
          >
            <View style={styles.avatar}>
              {profile.avatarUri ? (
                <Image
                  source={{ uri: profile.avatarUri }}
                  style={styles.avatarImage}
                  resizeMode="cover"
                />
              ) : (
                <Text style={styles.avatarText}>{getInitials(profile.nama)}</Text>
              )}
            </View>
            <View style={styles.cameraBadge}>
              <Ionicons name="camera" size={12} color="#FFFFFF" />
            </View>
          </Pressable>

          <View style={styles.profileHeaderText}>
            <Text style={styles.userName}>{profile.nama}</Text>
            <Text style={styles.userSub}>{profile.kampusJurusan}</Text>
            <View style={styles.photoLinksRow}>
              <Pressable onPress={handleAvatarPress} hitSlop={6}>
                <Text style={styles.changePhotoText}>
                  {profile.avatarUri ? 'Ganti Foto' : 'Ketuk foto untuk ganti'}
                </Text>
              </Pressable>
              {profile.avatarUri ? (
                <Pressable onPress={() => void persistAvatar(null)} hitSlop={6}>
                  <Text style={styles.removePhotoText}>• Hapus Foto</Text>
                </Pressable>
              ) : null}
            </View>
          </View>
        </View>

        {isEditing ? (
          <View style={styles.editForm}>
            <Text style={styles.inputLabel}>Nama Lengkap</Text>
            <TextInput
              value={draft.nama}
              onChangeText={(text) => setDraft((prev) => ({ ...prev, nama: text }))}
              placeholder="Masukkan nama Anda"
              placeholderTextColor={Colors.textMuted}
              style={styles.input}
            />

            <Text style={styles.inputLabel}>Kampus / Jurusan</Text>
            <TextInput
              value={draft.kampusJurusan}
              onChangeText={(text) =>
                setDraft((prev) => ({ ...prev, kampusJurusan: text }))
              }
              placeholder="Contoh: Teknik Komputer - Undip"
              placeholderTextColor={Colors.textMuted}
              style={styles.input}
            />

            <View style={styles.labelRow}>
              <Text style={styles.inputLabel}>Area Kos</Text>
              <Pressable
                onPress={() => setLocationModalVisible(true)}
                style={({ pressed }) => [
                  styles.inlineMapAction,
                  pressed && styles.buttonPressed,
                ]}
              >
                <Ionicons name="map-outline" size={14} color={Colors.primaryDark} />
                <Text style={styles.inlineMapActionText}>Pilih di Peta</Text>
              </Pressable>
            </View>
            <TextInput
              value={draft.areaKos}
              onChangeText={(text) =>
                setDraft((prev) => ({ ...prev, areaKos: text }))
              }
              placeholder="Contoh: Tembalang / Jl. Banjarsari"
              placeholderTextColor={Colors.textMuted}
              style={styles.input}
            />

            <Text style={styles.inputLabel}>Nomor HP / WhatsApp (Opsional)</Text>
            <TextInput
              value={draft.noHp}
              onChangeText={(text) => setDraft((prev) => ({ ...prev, noHp: text }))}
              placeholder="Contoh: 0812xxxxxxxx"
              placeholderTextColor={Colors.textMuted}
              keyboardType="phone-pad"
              style={styles.input}
            />

            <View style={styles.editActions}>
              <Pressable
                onPress={handleCancelEdit}
                disabled={saving}
                style={({ pressed }) => [
                  styles.cancelButton,
                  pressed && styles.buttonPressed,
                ]}
              >
                <Text style={styles.cancelButtonText}>Batal</Text>
              </Pressable>
              <Pressable
                onPress={() => void handleSaveProfile()}
                disabled={saving}
                style={({ pressed }) => [
                  styles.saveButton,
                  pressed && styles.buttonPressed,
                ]}
              >
                <Text style={styles.saveButtonText}>
                  {saving ? 'Menyimpan...' : 'Simpan'}
                </Text>
              </Pressable>
            </View>
          </View>
        ) : (
          <View style={styles.metaList}>
            <View style={styles.metaRow}>
              <Ionicons name="school-outline" size={18} color={Colors.primary} />
              <View style={styles.metaTextWrap}>
                <Text style={styles.metaLabel}>Kampus / Jurusan</Text>
                <Text style={styles.metaValue}>{profile.kampusJurusan}</Text>
              </View>
            </View>

            <View style={styles.metaRow}>
              <Ionicons name="home-outline" size={18} color={Colors.primary} />
              <View style={styles.metaTextWrap}>
                <Text style={styles.metaLabel}>Area Kos</Text>
                <Text style={styles.metaValue}>{profile.areaKos}</Text>

                {hasSavedPin ? (
                  <View style={styles.pinBadgeRow}>
                    <View style={styles.coordPill}>
                      <Ionicons
                        name="location"
                        size={12}
                        color={Colors.badgeSuccessText}
                      />
                      <Text style={styles.coordPillText}>
                        {profile.kosLat?.toFixed(5)}, {profile.kosLng?.toFixed(5)}
                      </Text>
                    </View>
                    <Pressable
                      onPress={handleOpenSavedKosPin}
                      style={({ pressed }) => [
                        styles.viewMapLink,
                        pressed && styles.buttonPressed,
                      ]}
                    >
                      <Text style={styles.viewMapLinkText}>Lihat di Maps</Text>
                    </Pressable>
                  </View>
                ) : null}
              </View>
            </View>

            <View style={styles.metaRow}>
              <Ionicons name="call-outline" size={18} color={Colors.primary} />
              <View style={styles.metaTextWrap}>
                <Text style={styles.metaLabel}>Nomor HP</Text>
                <Text style={styles.metaValue}>
                  {profile.noHp || 'Belum diisi'}
                </Text>
              </View>
            </View>

            <Pressable
              onPress={() => setLocationModalVisible(true)}
              style={({ pressed }) => [
                styles.mapPickerButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Ionicons name="map-outline" size={18} color={Colors.primaryDark} />
              <Text style={styles.mapPickerButtonText}>
                {hasSavedPin
                  ? 'Ubah Titik Kos di Peta'
                  : 'Pilih Titik Kos di Peta'}
              </Text>
            </Pressable>
          </View>
        )}

        <View style={styles.preferenceRow}>
          <View style={styles.preferenceTextWrap}>
            <Text style={styles.preferenceTitle}>Utamakan Layanan Antar-Jemput</Text>
            <Text style={styles.preferenceHint}>
              Simpan preferensi layanan harian yang melayani antar ke kos
            </Text>
          </View>
          <Switch
            value={profile.utamakanAntarJemput}
            onValueChange={(val) => void handleToggleDeliveryPreference(val)}
            trackColor={{ false: Colors.border, true: Colors.primarySoft }}
            thumbColor={profile.utamakanAntarJemput ? Colors.primary : '#F8FAFC'}
          />
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.appHeader}>
          <View style={styles.logoBadge}>
            <Ionicons name="compass-outline" size={30} color="#FFFFFF" />
          </View>
          <View style={styles.appTitleBlock}>
            <View style={styles.titleVersionRow}>
              <Text style={styles.appName}>{APP_INFO.name}</Text>
              <View style={styles.versionBadge}>
                <Text style={styles.versionText}>v{APP_INFO.version}</Text>
              </View>
            </View>
            <Text style={styles.appTagline}>{APP_INFO.tagline}</Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>Tentang Aplikasi</Text>
        <Text style={styles.description}>{APP_INFO.description}</Text>

        <Pressable
          onPress={() => setSuggestModalVisible(true)}
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Ionicons name="add-circle-outline" size={20} color="#FFFFFF" />
          <Text style={styles.primaryButtonText}>Usulkan Tempat Baru</Text>
        </Pressable>

        <Pressable
          onPress={handleOpenGitHub}
          style={({ pressed }) => [
            styles.githubButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Ionicons name="logo-github" size={18} color={Colors.textPrimary} />
          <Text style={styles.githubButtonText}>Repositori GitHub</Text>
        </Pressable>
      </View>

      {session ? (
        <View style={styles.card}>
          <View style={styles.accountRow}>
            <Ionicons name="mail-outline" size={18} color={Colors.primary} />
            <View style={styles.metaTextWrap}>
              <Text style={styles.metaLabel}>Akun Masuk</Text>
              <Text style={styles.metaValue}>{session.user.email}</Text>
            </View>
          </View>
          <Pressable
            onPress={handleLogout}
            style={({ pressed }) => [
              styles.logoutButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Ionicons name="log-out-outline" size={18} color={Colors.danger} />
            <Text style={styles.logoutButtonText}>Keluar dari Akun</Text>
          </Pressable>
        </View>
      ) : null}

      <SuggestPlaceModal
        visible={suggestModalVisible}
        onClose={() => setSuggestModalVisible(false)}
      />

      <LocationPickerModal
        visible={locationModalVisible}
        title="Pilih Titik Area Kos"
        initialLat={profile.kosLat}
        initialLng={profile.kosLng}
        initialAddress={profile.areaKos}
        onClose={() => setLocationModalVisible(false)}
        onConfirm={(res) => void handleConfirmLocation(res)}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  contentContainer: {
    padding: 16,
    gap: 16,
    paddingBottom: 32,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  editPillButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  editPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatarPressable: {
    position: 'relative',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  avatarText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  cameraBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.primaryDark,
    borderWidth: 2,
    borderColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileHeaderText: {
    flex: 1,
    gap: 2,
  },
  userName: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  userSub: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  photoLinksRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
    marginTop: 3,
  },
  changePhotoText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary,
  },
  removePhotoText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.danger,
  },
  metaList: {
    gap: 10,
    paddingTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  metaTextWrap: {
    flex: 1,
    gap: 2,
  },
  metaLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textMuted,
  },
  metaValue: {
    fontSize: 14,
    color: Colors.textPrimary,
  },
  pinBadgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  coordPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.badgeSuccessBg,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  coordPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.badgeSuccessText,
  },
  viewMapLink: {
    paddingVertical: 3,
  },
  viewMapLinkText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary,
  },
  mapPickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.primarySoft,
    paddingVertical: 11,
    borderRadius: 12,
    marginTop: 2,
  },
  mapPickerButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  editForm: {
    gap: 8,
    paddingTop: 4,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  inlineMapAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  inlineMapActionText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 2,
  },
  input: {
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 14,
    color: Colors.textPrimary,
  },
  editActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 6,
  },
  cancelButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 11,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  saveButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 11,
    borderRadius: 10,
    backgroundColor: Colors.primary,
  },
  saveButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  preferenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  preferenceTextWrap: {
    flex: 1,
    gap: 2,
  },
  preferenceTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  preferenceHint: {
    fontSize: 12,
    color: Colors.textMuted,
    lineHeight: 17,
  },
  appHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  logoBadge: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appTitleBlock: {
    flex: 1,
    gap: 4,
  },
  titleVersionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  appName: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  versionBadge: {
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  versionText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  appTagline: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
    color: Colors.textSecondary,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.primary,
    paddingVertical: 13,
    borderRadius: 12,
    marginTop: 2,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  githubButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.badgeNeutralBg,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingVertical: 12,
    borderRadius: 12,
  },
  githubButtonText: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  accountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.dangerSoft,
    paddingVertical: 12,
    borderRadius: 12,
  },
  logoutButtonText: {
    color: Colors.danger,
    fontSize: 14,
    fontWeight: '700',
  },
  buttonPressed: {
    opacity: 0.85,
  },
});
