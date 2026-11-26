import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { createJasaTeknis, createKebutuhanHarian } from '@/constants/api';
import { Colors } from '@/constants/colors';
import { buildGoogleMapsPinUrl } from '@/constants/location';
import {
  LocationPickerModal,
  type SelectedLocationResult,
} from './LocationPickerModal';

type PlaceType = 'jasa-teknis' | 'kebutuhan-harian';

const JASA_TEKNIS_CATEGORIES = [
  'Servis Laptop/HP',
  'Fotokopi/Print 24 Jam',
  'Toko Alat Tulis',
] as const;

const KEBUTUHAN_HARIAN_CATEGORIES = [
  'Laundry Kiloan',
  'Agen Galon & Gas LPG',
  'Bengkel/Tambal Ban',
  'Katering Harian',
] as const;

interface SuggestPlaceModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmitted?: (type: PlaceType) => void;
}

export function SuggestPlaceModal({
  visible,
  onClose,
  onSubmitted,
}: SuggestPlaceModalProps) {
  const [placeType, setPlaceType] = useState<PlaceType>('jasa-teknis');
  const [kategori, setKategori] = useState<string>(JASA_TEKNIS_CATEGORIES[0]);
  const [namaTempat, setNamaTempat] = useState('');
  const [jam, setJam] = useState('');
  const [harga, setHarga] = useState('');
  const [alamat, setAlamat] = useState('');
  const [noWa, setNoWa] = useState('');
  const [mapsUrl, setMapsUrl] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [antarJemput, setAntarJemput] = useState(true);
  const [ketentuanAntarJemput, setKetentuanAntarJemput] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [locationPickerVisible, setLocationPickerVisible] = useState(false);
  const [selectedLat, setSelectedLat] = useState<number | null>(null);
  const [selectedLng, setSelectedLng] = useState<number | null>(null);

  const categories =
    placeType === 'jasa-teknis'
      ? JASA_TEKNIS_CATEGORIES
      : KEBUTUHAN_HARIAN_CATEGORIES;

  const handleSelectType = (nextType: PlaceType) => {
    setPlaceType(nextType);
    setKategori(
      nextType === 'jasa-teknis'
        ? JASA_TEKNIS_CATEGORIES[0]
        : KEBUTUHAN_HARIAN_CATEGORIES[0]
    );
  };

  const resetForm = () => {
    setPlaceType('jasa-teknis');
    setKategori(JASA_TEKNIS_CATEGORIES[0]);
    setNamaTempat('');
    setJam('');
    setHarga('');
    setAlamat('');
    setNoWa('');
    setMapsUrl('');
    setDeskripsi('');
    setAntarJemput(true);
    setKetentuanAntarJemput('');
    setSelectedLat(null);
    setSelectedLng(null);
  };

  const handleConfirmMapLocation = ({
    address,
    lat,
    lng,
  }: SelectedLocationResult) => {
    setSelectedLat(lat);
    setSelectedLng(lng);
    setMapsUrl(buildGoogleMapsPinUrl(lat, lng));
    if (!alamat.trim()) {
      setAlamat(address);
    }
  };

  const handleClose = () => {
    if (submitting) {
      return;
    }
    onClose();
  };

  const handleSubmit = async () => {
    const trimmedName = namaTempat.trim();
    const trimmedJam = jam.trim();
    const trimmedHarga = harga.trim();
    const trimmedAlamat = alamat.trim();
    const trimmedDeskripsi = deskripsi.trim();

    if (
      !trimmedName ||
      !trimmedJam ||
      !trimmedHarga ||
      !trimmedAlamat ||
      !noWa.trim() ||
      !trimmedDeskripsi
    ) {
      Alert.alert(
        'Data Belum Lengkap',
        'Mohon lengkapi semua field bertanda wajib sebelum mengirim.'
      );
      return;
    }

    const digitsOnly = noWa.replace(/\D/g, '');
    const normalizedWa = digitsOnly.startsWith('0')
      ? `62${digitsOnly.slice(1)}`
      : digitsOnly;

    if (!/^62\d{8,15}$/.test(normalizedWa)) {
      Alert.alert(
        'Nomor WhatsApp Tidak Valid',
        'Masukkan nomor WhatsApp aktif (contoh: 081234567890 atau 6281234567890).'
      );
      return;
    }

    const resolvedMapsUrl =
      mapsUrl.trim() ||
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${trimmedName} ${trimmedAlamat}`
      )}`;

    const placeholderLabel = trimmedName.slice(0, 22) || 'LingkarKampus';
    const fotoUrl = `https://placehold.co/600x400/1D4ED8/FFFFFF/png?text=${encodeURIComponent(
      placeholderLabel
    )}`;

    setSubmitting(true);
    try {
      if (placeType === 'jasa-teknis') {
        await createJasaTeknis({
          nama_tempat: trimmedName,
          kategori,
          foto_url: fotoUrl,
          jam_buka: trimmedJam,
          estimasi_harga: trimmedHarga,
          alamat: trimmedAlamat,
          deskripsi: trimmedDeskripsi,
          no_wa: normalizedWa,
          maps_url: resolvedMapsUrl,
        });
      } else {
        await createKebutuhanHarian({
          nama_tempat: trimmedName,
          kategori,
          foto_url: fotoUrl,
          tarif_dasar: trimmedHarga,
          antar_jemput: antarJemput,
          ketentuan_antar_jemput:
            antarJemput && ketentuanAntarJemput.trim()
              ? ketentuanAntarJemput.trim()
              : null,
          jam_operasional: trimmedJam,
          alamat: trimmedAlamat,
          deskripsi: trimmedDeskripsi,
          no_wa: normalizedWa,
          maps_url: resolvedMapsUrl,
        });
      }

      const submittedType = placeType;
      resetForm();
      onClose();
      onSubmitted?.(submittedType);
      Alert.alert(
        'Tempat Berhasil Ditambahkan',
        'Terima kasih atas kontribusi Anda! Tarik ke bawah (pull-to-refresh) pada tab katalog terkait untuk melihat data terbaru.'
      );
    } catch (error) {
      Alert.alert(
        'Gagal Mengirim Data',
        error instanceof Error
          ? error.message
          : 'Terjadi kesalahan saat menyimpan usulan tempat.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        style={styles.modalContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Usulkan Tempat Baru</Text>
          <Pressable
            onPress={handleClose}
            hitSlop={10}
            disabled={submitting}
            accessibilityLabel="Tutup form"
          >
            <Ionicons name="close" size={24} color={Colors.textPrimary} />
          </Pressable>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.formContent}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.label}>Jenis Direktori *</Text>
          <View style={styles.segmentRow}>
            <Pressable
              onPress={() => handleSelectType('jasa-teknis')}
              style={[
                styles.segmentButton,
                placeType === 'jasa-teknis' && styles.segmentButtonActive,
              ]}
            >
              <Text
                style={[
                  styles.segmentText,
                  placeType === 'jasa-teknis' && styles.segmentTextActive,
                ]}
              >
                Jasa Teknis
              </Text>
            </Pressable>
            <Pressable
              onPress={() => handleSelectType('kebutuhan-harian')}
              style={[
                styles.segmentButton,
                placeType === 'kebutuhan-harian' && styles.segmentButtonActive,
              ]}
            >
              <Text
                style={[
                  styles.segmentText,
                  placeType === 'kebutuhan-harian' && styles.segmentTextActive,
                ]}
              >
                Kebutuhan Kos
              </Text>
            </Pressable>
          </View>

          <Text style={styles.label}>Kategori *</Text>
          <View style={styles.chipsWrap}>
            {categories.map((cat) => {
              const active = kategori === cat;
              return (
                <Pressable
                  key={cat}
                  onPress={() => setKategori(cat)}
                  style={[styles.chip, active && styles.chipActive]}
                >
                  <Text
                    style={[styles.chipText, active && styles.chipTextActive]}
                  >
                    {cat}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.label}>Nama Tempat *</Text>
          <TextInput
            value={namaTempat}
            onChangeText={setNamaTempat}
            placeholder="Contoh: Fotokopi Amanah 24 Jam"
            placeholderTextColor={Colors.textMuted}
            style={styles.input}
          />

          <Text style={styles.label}>
            {placeType === 'jasa-teknis' ? 'Jam Buka *' : 'Jam Operasional *'}
          </Text>
          <TextInput
            value={jam}
            onChangeText={setJam}
            placeholder="Contoh: 08.00 - 21.00 WIB"
            placeholderTextColor={Colors.textMuted}
            style={styles.input}
          />

          <Text style={styles.label}>
            {placeType === 'jasa-teknis' ? 'Estimasi Harga *' : 'Tarif Dasar *'}
          </Text>
          <TextInput
            value={harga}
            onChangeText={setHarga}
            placeholder={
              placeType === 'jasa-teknis'
                ? 'Contoh: Rp 50.000 - Rp 200.000'
                : 'Contoh: Rp 6.000 / kg'
            }
            placeholderTextColor={Colors.textMuted}
            style={styles.input}
          />

          {placeType === 'kebutuhan-harian' ? (
            <View style={styles.deliveryCard}>
              <View style={styles.switchRow}>
                <View style={styles.switchLabelWrap}>
                  <Text style={styles.switchTitle}>Melayani Antar-Jemput</Text>
                  <Text style={styles.switchHint}>
                    Aktifkan jika bisa antar ke kos
                  </Text>
                </View>
                <Switch
                  value={antarJemput}
                  onValueChange={setAntarJemput}
                  trackColor={{
                    false: Colors.border,
                    true: Colors.primarySoft,
                  }}
                  thumbColor={antarJemput ? Colors.primary : '#F8FAFC'}
                />
              </View>

              {antarJemput ? (
                <TextInput
                  value={ketentuanAntarJemput}
                  onChangeText={setKetentuanAntarJemput}
                  placeholder="Ketentuan (opsional, mis: Gratis radius 1 km)"
                  placeholderTextColor={Colors.textMuted}
                  style={styles.input}
                />
              ) : null}
            </View>
          ) : null}

          <Text style={styles.label}>Alamat Lengkap *</Text>
          <TextInput
            value={alamat}
            onChangeText={setAlamat}
            placeholder="Contoh: Jl. Banjarsari No. 10, Sekitar Kampus"
            placeholderTextColor={Colors.textMuted}
            style={styles.input}
          />

          <Text style={styles.label}>Nomor WhatsApp Aktif *</Text>
          <TextInput
            value={noWa}
            onChangeText={setNoWa}
            placeholder="Contoh: 081234567890"
            placeholderTextColor={Colors.textMuted}
            keyboardType="phone-pad"
            style={styles.input}
          />

          <View style={styles.labelRow}>
            <Text style={styles.label}>Link Google Maps (Opsional)</Text>
            <Pressable
              onPress={() => setLocationPickerVisible(true)}
              style={({ pressed }) => [
                styles.mapPickChip,
                pressed && styles.buttonPressed,
              ]}
            >
              <Ionicons name="map-outline" size={14} color={Colors.primaryDark} />
              <Text style={styles.mapPickChipText}>Pilih di Peta</Text>
            </Pressable>
          </View>
          <TextInput
            value={mapsUrl}
            onChangeText={setMapsUrl}
            placeholder="Kosongkan untuk buat tautan pencarian otomatis"
            placeholderTextColor={Colors.textMuted}
            autoCapitalize="none"
            keyboardType="url"
            style={styles.input}
          />

          <Text style={styles.label}>Deskripsi Layanan *</Text>
          <TextInput
            value={deskripsi}
            onChangeText={setDeskripsi}
            placeholder="Jelaskan layanan utama atau keunggulan tempat ini..."
            placeholderTextColor={Colors.textMuted}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
            style={[styles.input, styles.textArea]}
          />

          <Pressable
            onPress={() => void handleSubmit()}
            disabled={submitting}
            style={({ pressed }) => [
              styles.submitButton,
              submitting && styles.submitButtonDisabled,
              pressed && !submitting && styles.buttonPressed,
            ]}
          >
            {submitting ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Ionicons name="send-outline" size={18} color="#FFFFFF" />
                <Text style={styles.submitButtonText}>Kirim Usulan Tempat</Text>
              </>
            )}
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>

      <LocationPickerModal
        visible={locationPickerVisible}
        title="Pilih Titik Lokasi Tempat"
        initialLat={selectedLat}
        initialLng={selectedLng}
        initialAddress={alamat}
        onClose={() => setLocationPickerVisible(false)}
        onConfirm={handleConfirmMapLocation}
      />
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 14,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  scrollView: {
    flex: 1,
  },
  formContent: {
    padding: 16,
    gap: 10,
    paddingBottom: 36,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 4,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  mapPickChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  mapPickChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  segmentRow: {
    flexDirection: 'row',
    gap: 10,
  },
  segmentButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    alignItems: 'center',
  },
  segmentButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  segmentText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  segmentTextActive: {
    color: '#FFFFFF',
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  chipActive: {
    backgroundColor: Colors.primarySoft,
    borderColor: Colors.primary,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  chipTextActive: {
    color: Colors.primaryDark,
  },
  input: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: Colors.textPrimary,
  },
  textArea: {
    minHeight: 86,
    paddingTop: 10,
  },
  deliveryCard: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 10,
    marginTop: 4,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  switchLabelWrap: {
    flex: 1,
    gap: 2,
  },
  switchTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  switchHint: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 10,
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
