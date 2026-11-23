import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SuggestPlaceModal } from '@/components/SuggestPlaceModal';
import { openExternalUrl } from '@/constants/api';
import { Colors } from '@/constants/colors';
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

export default function ProfileScreen() {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_USER_PROFILE);
  const [draft, setDraft] = useState<UserProfile>(DEFAULT_USER_PROFILE);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [suggestModalVisible, setSuggestModalVisible] = useState(false);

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
      noHp: draft.noHp.trim(),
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

  const handleOpenGitHub = () => {
    void openExternalUrl(APP_INFO.githubUrl, 'Tidak Dapat Membuka GitHub');
  };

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
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{getInitials(profile.nama)}</Text>
          </View>
          <View style={styles.profileHeaderText}>
            <Text style={styles.userName}>{profile.nama}</Text>
            <Text style={styles.userSub}>{profile.kampusJurusan}</Text>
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

            <Text style={styles.inputLabel}>Area Kos</Text>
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

      <SuggestPlaceModal
        visible={suggestModalVisible}
        onClose={() => setSuggestModalVisible(false)}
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
    gap: 12,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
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
    gap: 1,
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
  editForm: {
    gap: 8,
    paddingTop: 4,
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
  buttonPressed: {
    opacity: 0.85,
  },
});
