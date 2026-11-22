import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { buildWhatsAppUrl, openExternalUrl } from '@/constants/api';
import { Colors } from '@/constants/colors';
import { APP_INFO, DEVELOPER_PROFILE } from '@/constants/profile';

export default function ProfileScreen() {
  const handleSuggestPlace = () => {
    const url = buildWhatsAppUrl(
      APP_INFO.suggestPlaceWa,
      APP_INFO.suggestPlaceMessage
    );
    void openExternalUrl(url, 'Tidak Dapat Membuka WhatsApp');
  };

  const handleOpenGitHub = () => {
    void openExternalUrl(
      DEVELOPER_PROFILE.githubUrl,
      'Tidak Dapat Membuka GitHub'
    );
  };

  const handleContactDeveloper = () => {
    const url = buildWhatsAppUrl(
      DEVELOPER_PROFILE.contactWa,
      'Halo, saya ingin menghubungi pengembang aplikasi LingkarKampus.'
    );
    void openExternalUrl(url, 'Tidak Dapat Membuka WhatsApp');
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.card}>
        <View style={styles.appHeader}>
          <View style={styles.logoBadge}>
            <Ionicons name="school-outline" size={32} color="#FFFFFF" />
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
          onPress={handleSuggestPlace}
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Ionicons name="add-circle-outline" size={20} color="#FFFFFF" />
          <Text style={styles.primaryButtonText}>Usulkan Tempat Baru</Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Profile Pengembang</Text>

        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={30} color={Colors.primaryDark} />
          </View>
          <View style={styles.profileHeaderText}>
            <Text style={styles.devName}>{DEVELOPER_PROFILE.nama}</Text>
            <Text style={styles.devNim}>NIM: {DEVELOPER_PROFILE.nim}</Text>
          </View>
        </View>

        <View style={styles.metaList}>
          <View style={styles.metaRow}>
            <Ionicons name="people-outline" size={18} color={Colors.primary} />
            <Text style={styles.metaText}>{DEVELOPER_PROFILE.kelompokShift}</Text>
          </View>
          <View style={styles.metaRow}>
            <Ionicons name="book-outline" size={18} color={Colors.primary} />
            <Text style={styles.metaText}>{DEVELOPER_PROFILE.mataKuliah}</Text>
          </View>
          <View style={styles.metaRow}>
            <Ionicons name="mail-outline" size={18} color={Colors.primary} />
            <Text style={styles.metaText}>{DEVELOPER_PROFILE.email}</Text>
          </View>
        </View>

        <View style={styles.linkRow}>
          <Pressable
            onPress={handleOpenGitHub}
            style={({ pressed }) => [
              styles.secondaryButton,
              styles.githubButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Ionicons name="logo-github" size={18} color="#FFFFFF" />
            <Text style={styles.secondaryButtonText}>GitHub</Text>
          </Pressable>

          <Pressable
            onPress={handleContactDeveloper}
            style={({ pressed }) => [
              styles.secondaryButton,
              styles.contactButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Ionicons name="logo-whatsapp" size={18} color="#FFFFFF" />
            <Text style={styles.secondaryButtonText}>Kontak WA</Text>
          </Pressable>
        </View>
      </View>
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
  appHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  logoBadge: {
    width: 60,
    height: 60,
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
    marginTop: 2,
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
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.textPrimary,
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
    backgroundColor: Colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileHeaderText: {
    flex: 1,
    gap: 2,
  },
  devName: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  devNim: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  metaList: {
    gap: 8,
    paddingTop: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  metaText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: Colors.textSecondary,
  },
  linkRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  secondaryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 12,
  },
  githubButton: {
    backgroundColor: '#0F172A',
  },
  contactButton: {
    backgroundColor: Colors.whatsapp,
  },
  secondaryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  buttonPressed: {
    opacity: 0.85,
  },
});
