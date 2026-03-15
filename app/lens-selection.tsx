import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { LensSelection, LensType, PowerType } from '../constants/types';
import { useCart } from '../context/CartContext';

type RxData = {
  sph: string;
  cyl: string;
  axis: string;
};

export default function LensSelectionScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { addToCart } = useCart();

  const framePrice = Number(params.price) || 1500;

  const [step, setStep] = useState(1);
  const [selectedPower, setSelectedPower] = useState<PowerType | null>(null);
  const [selectedLens, setSelectedLens] = useState<{ type: LensType, price: number } | null>(null);

  // Prescription Step State
  const [rxMethod, setRxMethod] = useState<'manual' | 'upload' | 'later' | null>(null);
  const [manualRx, setManualRx] = useState<{ od: RxData, os: RxData, pd: string }>({
    od: { sph: '', cyl: '', axis: '' },
    os: { sph: '', cyl: '', axis: '' },
    pd: '',
  });

  const powerOptions: { type: PowerType, desc: string, icon: any }[] = [
    { type: 'Zero Power', desc: 'Block glare & harmful blue light', icon: 'shield-checkmark-outline' },
    { type: 'Single Vision', desc: 'For distance or near vision', icon: 'eye-outline' },
    { type: 'Progressive / Bifocals', desc: 'For both distance & near vision', icon: 'glasses-outline' },
    { type: 'Frame Only', desc: 'No lenses included', icon: 'scan-outline' },
  ];

  const lensOptions: { type: LensType, price: number, desc: string, benefits: string[] }[] = [
    {
      type: 'Standard', price: 0, desc: 'Basic clear lenses',
      benefits: ['Standard Index', 'Scratch Resistant']
    },
    {
      type: 'Anti-Glare', price: 500, desc: 'Reduces reflections & glare',
      benefits: ['Anti-Reflective', 'UV Protection', 'Scratch Resistant']
    },
    {
      type: 'Blu Screen', price: 1200, desc: 'Blocks harmful light from screens',
      benefits: ['Blue Light Blocking', 'Anti-Glare', 'UV 400', 'Water Repellent']
    },
    {
      type: 'Premium Blu', price: 2500, desc: 'Thinnest lenses with max protection',
      benefits: ['High Index 1.67', 'Blue Light Blocking', 'Smudge Proof', 'Anti-Glare']
    },
  ];

  const handleNextStep = () => {
    if (step === 1) {
      if (!selectedPower) {
        Alert.alert('Required', 'Please select a power type to continue');
        return;
      }
      if (selectedPower === 'Frame Only' || selectedPower === 'Zero Power') {
        // Zero Power doesn't need prescription details in this context
        const selection: LensSelection | undefined = selectedPower === 'Zero Power'
          ? { powerType: 'Zero Power', lensType: 'Standard', lensPrice: 0 }
          : undefined;

        addToCart(
          { id: params.productId as string, name: params.name as string, price: framePrice } as any,
          selection
        );
        router.push('/cart');
      } else {
        setStep(2);
      }
    } else if (step === 2) {
      if (!selectedLens) {
        Alert.alert('Required', 'Please select a lens to continue');
        return;
      }
      setStep(3);
    } else {
      // Step 3: Prescription Finalization
      if (!rxMethod) {
        Alert.alert('Required', 'Please select how you want to provide your prescription');
        return;
      }

      if (rxMethod === 'manual') {
        const { od, os } = manualRx;
        if (!od.sph || !os.sph) {
          Alert.alert('Incomplete', 'Please at least enter the SPH values for both eyes');
          return;
        }
      }

      const selection: LensSelection = {
        powerType: selectedPower!,
        lensType: selectedLens!.type,
        lensPrice: selectedLens!.price,
        prescriptionInfo: rxMethod === 'later'
          ? 'Submit later (within 2 days)'
          : rxMethod === 'upload'
            ? 'Uploaded Photo'
            : `Manual: OD(${manualRx.od.sph}) OS(${manualRx.os.sph})`,
      };

      addToCart(
        { id: params.productId as string, name: params.name as string, price: framePrice } as any,
        selection
      );
      router.push('/cart');
    }
  };

  const updateManualRx = (eye: 'od' | 'os', field: keyof RxData, value: string) => {
    setManualRx(prev => ({
      ...prev,
      [eye]: { ...prev[eye], [field]: value }
    }));
  };

  const currentTotal = framePrice + (selectedLens ? selectedLens.price : 0);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => step > 1 ? setStep(step - 1) : router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { width: `${(step / 3) * 100}%` }]} />
        </View>
        <Text style={styles.stepText}>Step {step} of 3</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>
          {step === 1 ? 'Select Prescription Type' : step === 2 ? 'Choose Your Lenses' : 'Add Eye Power'}
        </Text>
        <Text style={styles.subtitle}>
          {step === 1
            ? 'What kind of vision correction do you need?'
            : step === 2
              ? `For ${selectedPower} prescription`
              : 'How would you like to provide your prescription?'}
        </Text>

        {step === 1 && (
          <View style={styles.optionsList}>
            {powerOptions.map((option) => (
              <TouchableOpacity
                key={option.type}
                style={[
                  styles.optionCard,
                  selectedPower === option.type && styles.optionCardActive
                ]}
                onPress={() => setSelectedPower(option.type)}
              >
                <View style={styles.optionIconContainer}>
                  <Ionicons name={option.icon} size={28} color={selectedPower === option.type ? Colors.primary : Colors.textLight} />
                </View>
                <View style={styles.optionContent}>
                  <Text style={[styles.optionTitle, selectedPower === option.type && styles.optionTitleActive]}>
                    {option.type}
                  </Text>
                  <Text style={styles.optionDesc}>{option.desc}</Text>
                </View>
                {selectedPower === option.type && (
                  <Ionicons name="checkmark-circle" size={24} color={Colors.success} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        )}

        {step === 2 && (
          <View style={styles.optionsList}>
            {lensOptions.map((lens) => (
              <TouchableOpacity
                key={lens.type}
                style={[
                  styles.lensCard,
                  selectedLens?.type === lens.type && styles.lensCardActive
                ]}
                onPress={() => setSelectedLens({ type: lens.type, price: lens.price })}
              >
                <View style={styles.lensHeader}>
                  <Text style={styles.lensTitle}>{lens.type}</Text>
                  <Text style={styles.lensPrice}>+₹{lens.price}</Text>
                </View>
                <Text style={styles.lensDesc}>{lens.desc}</Text>

                <View style={styles.benefitsList}>
                  {lens.benefits.map((benefit, idx) => (
                    <View key={idx} style={styles.benefitRow}>
                      <Ionicons name="checkmark-outline" size={16} color={Colors.success} />
                      <Text style={styles.benefitText}>{benefit}</Text>
                    </View>
                  ))}
                </View>

                {selectedLens?.type === lens.type && (
                  <View style={styles.selectedBadge}>
                    <Text style={styles.selectedBadgeText}>Selected</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        )}

        {step === 3 && (
          <View style={styles.prescriptionContainer}>
            {/* Options */}
            <View style={styles.rxOptionsRow}>
              {[
                { id: 'manual', label: 'Enter Manually', icon: 'create-outline' },
                { id: 'later', label: 'Submit Later', icon: 'time-outline' },
                { id: 'upload', label: 'Upload Photo', icon: 'cloud-upload-outline' },
              ].map(opt => (
                <TouchableOpacity
                  key={opt.id}
                  style={[styles.rxOptionBtn, rxMethod === opt.id && styles.rxOptionBtnActive]}
                  onPress={() => setRxMethod(opt.id as any)}
                >
                  <Ionicons name={opt.icon as any} size={24} color={rxMethod === opt.id ? '#fff' : Colors.text} />
                  <Text style={[styles.rxOptionLabel, rxMethod === opt.id && { color: '#fff' }]}>{opt.label}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {rxMethod === 'manual' && (
              <View style={styles.manualForm}>
                <View style={styles.rxTableHeader}>
                  <View style={{ width: 60 }} />
                  <Text style={styles.headerLabel}>SPH</Text>
                  <Text style={styles.headerLabel}>CYL</Text>
                  <Text style={styles.headerLabel}>AXIS</Text>
                </View>

                {/* Right Eye */}
                <View style={styles.rxRow}>
                  <Text style={styles.eyeLabel}>RE (OD)</Text>
                  <TextInput style={styles.rxInput} placeholder="0.00" value={manualRx.od.sph} onChangeText={(v) => updateManualRx('od', 'sph', v)} keyboardType="numeric" />
                  <TextInput style={styles.rxInput} placeholder="0.00" value={manualRx.od.cyl} onChangeText={(v) => updateManualRx('od', 'cyl', v)} keyboardType="numeric" />
                  <TextInput style={styles.rxInput} placeholder="0" value={manualRx.od.axis} onChangeText={(v) => updateManualRx('od', 'axis', v)} keyboardType="numeric" />
                </View>

                {/* Left Eye */}
                <View style={styles.rxRow}>
                  <Text style={styles.eyeLabel}>LE (OS)</Text>
                  <TextInput style={styles.rxInput} placeholder="0.00" value={manualRx.os.sph} onChangeText={(v) => updateManualRx('os', 'sph', v)} keyboardType="numeric" />
                  <TextInput style={styles.rxInput} placeholder="0.00" value={manualRx.os.cyl} onChangeText={(v) => updateManualRx('os', 'cyl', v)} keyboardType="numeric" />
                  <TextInput style={styles.rxInput} placeholder="0" value={manualRx.os.axis} onChangeText={(v) => updateManualRx('os', 'axis', v)} keyboardType="numeric" />
                </View>

                <View style={styles.pdSection}>
                  <Text style={styles.pdLabel}>Pupillary Distance (PD):</Text>
                  <TextInput style={[styles.rxInput, { width: 80 }]} placeholder="e.g. 62" value={manualRx.pd} onChangeText={(v) => setManualRx({ ...manualRx, pd: v })} keyboardType="numeric" />
                </View>
              </View>
            )}

            {rxMethod === 'later' && (
              <View style={styles.infoCard}>
                <Ionicons name="information-circle-outline" size={40} color={Colors.primary} />
                <Text style={styles.infoTitle}>I'll enter power within 2 days</Text>
                <Text style={styles.infoDesc}>Don't have your power handy? No worries. You can place the order now and share your power later through your account or WhatsApp.</Text>
              </View>
            )}

            {rxMethod === 'upload' && (
              <View style={styles.uploadPlaceholder}>
                <Ionicons name="camera-outline" size={50} color={Colors.textLight} />
                <Text style={styles.uploadText}>Click to browse or take a photo</Text>
                <TouchableOpacity style={styles.browseBtn}>
                  <Text style={styles.browseBtnText}>Browse Files</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}
      </ScrollView>

      {/* Footer Pricing Summary */}
      <View style={styles.footer}>
        <View style={styles.priceSummary}>
          <Text style={styles.totalLabel}>Total Price</Text>
          <Text style={styles.totalPrice}>₹{currentTotal}</Text>
          <Text style={styles.breakdownText}>
            Frame: ₹{framePrice} {selectedLens ? `+ Lens: ₹${selectedLens.price}` : ''}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.continueButton, ((step === 1 && !selectedPower) || (step === 2 && !selectedLens) || (step === 3 && !rxMethod)) && styles.disabledButton]}
          onPress={handleNextStep}
        >
          <Text style={styles.continueButtonText}>
            {step < 3 ? 'Continue' : 'Add to Cart'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row', alignItems: 'center', padding: 15,
    backgroundColor: Colors.cardBackground, borderBottomWidth: 1, borderBottomColor: Colors.border
  },
  backButton: { padding: 5, marginRight: 15 },
  progressContainer: { flex: 1, height: 6, backgroundColor: '#eee', borderRadius: 3, marginRight: 15 },
  progressBar: { height: '100%', backgroundColor: Colors.primary, borderRadius: 3 },
  stepText: { fontSize: 14, color: Colors.textLight, fontWeight: '500' },
  scrollContent: { padding: 20, paddingBottom: 120 },
  title: { fontSize: 24, fontWeight: 'bold', color: Colors.text, marginBottom: 5 },
  subtitle: { fontSize: 16, color: Colors.textLight, marginBottom: 25 },
  optionsList: { gap: 15 },
  optionCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.cardBackground,
    padding: 20, borderRadius: 12, borderWidth: 2, borderColor: 'transparent',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 2,
  },
  optionCardActive: { borderColor: Colors.secondary, backgroundColor: '#F0F9F8' },
  optionIconContainer: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#F5F5F5', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  optionContent: { flex: 1 },
  optionTitle: { fontSize: 16, fontWeight: 'bold', color: Colors.text, marginBottom: 4 },
  optionTitleActive: { color: Colors.primary },
  optionDesc: { fontSize: 14, color: Colors.textLight },
  lensCard: {
    backgroundColor: Colors.cardBackground, padding: 20, borderRadius: 12, borderWidth: 2, borderColor: Colors.border, position: 'relative',
  },
  lensCardActive: { borderColor: Colors.primary, backgroundColor: '#F5F8FA' },
  lensHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 },
  lensTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.text },
  lensPrice: { fontSize: 18, fontWeight: 'bold', color: Colors.success },
  lensDesc: { fontSize: 14, color: Colors.textLight, marginBottom: 15 },
  benefitsList: { gap: 8 },
  benefitRow: { flexDirection: 'row', alignItems: 'center' },
  benefitText: { fontSize: 14, color: Colors.text, marginLeft: 8 },
  selectedBadge: { position: 'absolute', top: -12, right: 20, backgroundColor: Colors.primary, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  selectedBadgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },

  // Prescription Step
  prescriptionContainer: { gap: 20 },
  rxOptionsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  rxOptionBtn: { flex: 1, backgroundColor: '#fff', padding: 12, borderRadius: 10, alignItems: 'center', borderWidth: 1, borderColor: Colors.border, marginHorizontal: 4 },
  rxOptionBtnActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  rxOptionLabel: { fontSize: 11, fontWeight: 'bold', marginTop: 8, textAlign: 'center' },

  manualForm: { backgroundColor: '#fff', padding: 15, borderRadius: 12, borderWidth: 1, borderColor: Colors.border },
  rxTableHeader: { flexDirection: 'row', marginBottom: 10, paddingLeft: 60 },
  headerLabel: { flex: 1, textAlign: 'center', fontSize: 12, fontWeight: 'bold', color: Colors.textLight },
  rxRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  eyeLabel: { width: 60, fontSize: 14, fontWeight: 'bold', color: Colors.text },
  rxInput: { flex: 1, height: 40, borderWidth: 1, borderColor: Colors.border, borderRadius: 6, marginHorizontal: 4, textAlign: 'center', fontSize: 14 },
  pdSection: { flexDirection: 'row', alignItems: 'center', marginTop: 10, borderTopWidth: 1, borderTopColor: '#eee', paddingTop: 15 },
  pdLabel: { fontSize: 14, fontWeight: '500', flex: 1 },

  infoCard: { backgroundColor: '#F0F7FF', padding: 25, borderRadius: 12, alignItems: 'center', gap: 10 },
  infoTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.primary },
  infoDesc: { fontSize: 14, color: '#444', textAlign: 'center', lineHeight: 20 },

  uploadPlaceholder: { height: 200, backgroundColor: '#F9f9f9', borderRadius: 12, borderStyle: 'dashed', borderWidth: 2, borderColor: '#ccc', justifyContent: 'center', alignItems: 'center', gap: 10 },
  uploadText: { fontSize: 14, color: Colors.textLight },
  browseBtn: { backgroundColor: Colors.primary, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20 },
  browseBtnText: { color: '#fff', fontWeight: 'bold' },

  footer: {
    padding: 20, backgroundColor: Colors.cardBackground, borderTopWidth: 1, borderTopColor: Colors.border,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'
  },
  priceSummary: { flex: 1 },
  totalLabel: { fontSize: 12, color: Colors.textLight },
  totalPrice: { fontSize: 22, fontWeight: 'bold', color: Colors.text, marginVertical: 2 },
  breakdownText: { fontSize: 12, color: Colors.textLight },
  continueButton: { backgroundColor: Colors.secondary, paddingHorizontal: 30, paddingVertical: 15, borderRadius: 8 },
  disabledButton: { backgroundColor: '#ccc' },
  continueButtonText: { color: Colors.primary, fontSize: 16, fontWeight: 'bold' },
});
