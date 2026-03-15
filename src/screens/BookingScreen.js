import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

const STORES = [
  { id: '1', name: 'Specsmakers - Indiranagar', distance: '1.2 km', address: '100ft Road, Indiranagar, Bangalore', slots: 'Available today' },
  { id: '2', name: 'Specsmakers - Koramangala', distance: '3.5 km', address: '80ft Road, 4th Block, Koramangala', slots: 'Available tomorrow' },
  { id: '3', name: 'Specsmakers - Jayanagar', distance: '5.1 km', address: '11th Main, 4th Block, Jayanagar', slots: 'Available today' },
];

export default function BookingScreen({ navigation }) {
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [selectedStore, setSelectedStore] = useState(STORES[0].id);

  const renderBookingForm = () => (
    <>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Select Showroom</Text>
        <View style={{width: 24}} /> 
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionTitle}>Nearby Showrooms</Text>
        
        {STORES.map(store => (
          <TouchableOpacity 
            key={store.id} 
            style={[styles.storeCard, selectedStore === store.id && styles.storeCardActive]}
            onPress={() => setSelectedStore(store.id)}
          >
            <View style={styles.storeHeader}>
              <View style={styles.storeNameRow}>
                 <Ionicons name="location" size={18} color={selectedStore === store.id ? COLORS.primary : COLORS.textLight} />
                 <Text style={[styles.storeName, selectedStore === store.id && styles.storeNameActive]}>{store.name}</Text>
              </View>
              <Text style={styles.storeDistance}>{store.distance}</Text>
            </View>
            <Text style={styles.storeAddress}>{store.address}</Text>
            
            <View style={styles.slotBadge}>
              <Ionicons name="time-outline" size={14} color={COLORS.accent} />
              <Text style={styles.slotText}>{store.slots}</Text>
            </View>

            {selectedStore === store.id && (
              <View style={styles.radioActive}>
                <View style={styles.radioInner} />
              </View>
            )}
            {selectedStore !== store.id && <View style={styles.radioInactive} />}
          </TouchableOpacity>
        ))}

        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Customer Details</Text>
        <View style={styles.inputCard}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Full Name</Text>
            <TextInput style={styles.input} placeholder="Enter your name" />
          </View>
          <View style={styles.divider} />
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Mobile Number</Text>
            <View style={styles.phoneRow}>
              <Text style={styles.countryCode}>+91</Text>
              <TextInput style={styles.input} placeholder="10-digit number" keyboardType="phone-pad" />
            </View>
          </View>
        </View>

      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.confirmBtn} onPress={() => setIsConfirmed(true)}>
          <Text style={styles.confirmBtnText}>Confirm Booking - ₹1419</Text>
        </TouchableOpacity>
      </View>
    </>
  );

  const renderConfirmation = () => (
    <View style={styles.successContainer}>
      <View style={styles.successIconCircle}>
        <Ionicons name="checkmark" size={60} color={COLORS.white} />
      </View>
      
      <Text style={styles.successTitle}>Booking Confirmed!</Text>
      <Text style={styles.successSub}>Your frames are waiting for you at Specsmakers Indiranagar.</Text>

      <View style={styles.bookingIdCard}>
        <Text style={styles.bookingCardLabel}>Booking ID</Text>
        <Text style={styles.bookingCardValue}>SPX-9821-44A</Text>
      </View>

      <TouchableOpacity style={styles.actionBtn}>
        <Text style={styles.actionBtnText}>View Order Details</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.homeBtn} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.homeBtnText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {!isConfirmed ? renderBookingForm() : renderConfirmation()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  backBtn: {
    padding: 4,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 16,
  },
  storeCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    position: 'relative',
  },
  storeCardActive: {
    borderColor: COLORS.primary,
    backgroundColor: '#F8FAFC',
  },
  storeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    paddingRight: 24,
  },
  storeNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  storeName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
    marginLeft: 6,
  },
  storeNameActive: {
    color: COLORS.primary,
  },
  storeDistance: {
    fontSize: 13,
    color: COLORS.textLight,
    fontWeight: '500',
  },
  storeAddress: {
    fontSize: 13,
    color: COLORS.textLight,
    marginBottom: 12,
    paddingLeft: 24,
  },
  slotBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginLeft: 24,
  },
  slotText: {
    fontSize: 12,
    color: '#2E7D32',
    fontWeight: '600',
    marginLeft: 4,
  },
  radioInactive: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  radioActive: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
  },
  inputCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingHorizontal: 16,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  inputGroup: {
    paddingVertical: 16,
  },
  inputLabel: {
    fontSize: 12,
    color: COLORS.textLight,
    marginBottom: 8,
  },
  input: {
    fontSize: 16,
    color: COLORS.text,
    padding: 0,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countryCode: {
    fontSize: 16,
    color: COLORS.text,
    marginRight: 10,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },
  bottomBar: {
    backgroundColor: COLORS.white,
    padding: 20,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  confirmBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmBtnText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  successContainer: {
    flex: 1,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  successIconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 12,
  },
  successSub: {
    fontSize: 15,
    color: COLORS.textLight,
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 22,
  },
  bookingIdCard: {
    backgroundColor: COLORS.background,
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 40,
    borderWidth: 1,
    borderColor: COLORS.border,
    width: '100%',
  },
  bookingCardLabel: {
    fontSize: 13,
    color: COLORS.textLight,
    marginBottom: 4,
  },
  bookingCardValue: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 1,
  },
  actionBtn: {
    backgroundColor: COLORS.primary,
    width: '100%',
    paddingVertical: 16,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  actionBtnText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 15,
  },
  homeBtn: {
    width: '100%',
    paddingVertical: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  homeBtnText: {
    color: COLORS.textLight,
    fontWeight: '600',
    fontSize: 15,
  }
});
