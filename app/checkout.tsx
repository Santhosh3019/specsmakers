import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { useCart } from '../context/CartContext';

export default function CheckoutScreen() {
  const router = useRouter();
  const { cartTotal, itemCount } = useCart();

  const [address, setAddress] = useState({
    name: '',
    phone: '',
    pincode: '',
    street: '',
    city: '',
  });

  const isFormValid = Object.values(address).every(field => field.trim().length > 0);

  const handlePlaceOrder = () => {
    if (!isFormValid) {
      Alert.alert('Incomplete', 'Please fill all address fields');
      return;
    }
    Alert.alert('Success!', 'Your order has been placed successfully.', [
      { text: 'OK', onPress: () => router.push('/') }
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        
        {/* Progress Tracker */}
        <View style={styles.trackerContainer}>
          <View style={styles.trackerStep}>
            <View style={[styles.trackerCircle, styles.trackerCircleActive]}>
              <Ionicons name="location-outline" size={16} color="#fff" />
            </View>
            <Text style={styles.trackerTextActive}>Address</Text>
          </View>
          <View style={styles.trackerLine} />
          <View style={styles.trackerStep}>
            <View style={styles.trackerCircle}>
              <Ionicons name="card-outline" size={16} color={Colors.textLight} />
            </View>
            <Text style={styles.trackerText}>Payment</Text>
          </View>
        </View>

        {/* Form Fields */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Shipping Address</Text>
          
          <TextInput
            style={styles.input}
            placeholder="Full Name"
            value={address.name}
            onChangeText={(t) => setAddress({...address, name: t})}
          />
          <TextInput
            style={styles.input}
            placeholder="Mobile Number"
            keyboardType="phone-pad"
            value={address.phone}
            onChangeText={(t) => setAddress({...address, phone: t})}
          />
          <View style={styles.row}>
            <TextInput
              style={[styles.input, { flex: 1, marginRight: 10 }]}
              placeholder="Pincode"
              keyboardType="numeric"
              value={address.pincode}
              onChangeText={(t) => setAddress({...address, pincode: t})}
            />
            <TextInput
              style={[styles.input, { flex: 1.5 }]}
              placeholder="City / District"
              value={address.city}
              onChangeText={(t) => setAddress({...address, city: t})}
            />
          </View>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="House No, Building, Street, Area"
            multiline
            numberOfLines={3}
            value={address.street}
            onChangeText={(t) => setAddress({...address, street: t})}
          />
        </View>

        {/* Order Summary Summary */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Items ({itemCount})</Text>
            <Text style={styles.summaryValue}>₹{cartTotal}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Standard Shipping</Text>
            <Text style={styles.summaryValueFree}>FREE</Text>
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.footerTotal}>₹{cartTotal}</Text>
          <Text style={styles.footerSub}>Amount Payable</Text>
        </View>
        <TouchableOpacity 
          style={[styles.payButton, !isFormValid && styles.payButtonDisabled]}
          onPress={handlePlaceOrder}
        >
          <Ionicons name="lock-closed" size={16} color={isFormValid ? Colors.primary : '#999'} style={{ marginRight: 8 }} />
          <Text style={[styles.payText, !isFormValid && styles.payTextDisabled]}>Pay Now</Text>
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
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.text },
  scrollContent: { padding: 15, paddingBottom: 100 },
  
  trackerContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 25, marginTop: 10 },
  trackerStep: { alignItems: 'center' },
  trackerCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.border, justifyContent: 'center', alignItems: 'center', marginBottom: 5 },
  trackerCircleActive: { backgroundColor: Colors.primary },
  trackerText: { fontSize: 12, color: Colors.textLight },
  trackerTextActive: { fontSize: 12, color: Colors.primary, fontWeight: 'bold' },
  trackerLine: { width: 40, height: 2, backgroundColor: Colors.border, marginHorizontal: 15, marginBottom: 15 },

  card: { backgroundColor: Colors.cardBackground, padding: 20, borderRadius: 12, marginBottom: 20, borderWidth: 1, borderColor: Colors.border },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: Colors.text, marginBottom: 15 },
  
  input: {
    borderWidth: 1, borderColor: Colors.border, borderRadius: 8, padding: 15,
    fontSize: 16, color: Colors.text, backgroundColor: '#FAFAFA', marginBottom: 15,
  },
  row: { flexDirection: 'row' },
  textArea: { height: 80, textAlignVertical: 'top' },

  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  summaryText: { fontSize: 14, color: Colors.textLight },
  summaryValue: { fontSize: 14, color: Colors.text, fontWeight: '500' },
  summaryValueFree: { fontSize: 14, color: Colors.success, fontWeight: 'bold' },

  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: Colors.cardBackground,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20,
    borderTopWidth: 1, borderTopColor: Colors.border, elevation: 10,
  },
  footerTotal: { fontSize: 22, fontWeight: 'bold', color: Colors.text },
  footerSub: { fontSize: 12, color: Colors.textLight },
  payButton: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.secondary,
    paddingHorizontal: 30, paddingVertical: 15, borderRadius: 8,
  },
  payButtonDisabled: { backgroundColor: '#E0E0E0' },
  payText: { color: Colors.primary, fontSize: 16, fontWeight: 'bold' },
  payTextDisabled: { color: '#999' },
});
