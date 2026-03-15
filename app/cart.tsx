import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { useCart } from '../context/CartContext';
export default function CartScreen() {
  const router = useRouter();
  const { items, removeFromCart, updateQuantity, cartTotal, subTotal, bogoDiscount } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const applyCoupon = () => {
    if (couponCode.toUpperCase() === 'SPECS50') {
      setDiscount(500); // Flat ₹500 off
    } else {
      setDiscount(0);
    }
  };

  const finalTotal = Math.max(0, cartTotal - discount);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Cart ({items.length})</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {items.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="cart-outline" size={80} color={Colors.textLight} />
            <Text style={styles.emptyText}>Your cart is empty!</Text>
            <TouchableOpacity style={styles.shopButton} onPress={() => router.push('/')}>
              <Text style={styles.shopButtonText}>Shop Now</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {bogoDiscount > 0 && (
              <View style={{ backgroundColor: '#e8f5e9', padding: 15, borderRadius: 8, marginBottom: 15, borderWidth: 1, borderColor: Colors.success }}>
                <Text style={{ color: Colors.success, fontWeight: 'bold', fontSize: 16, textAlign: 'center' }}>Buy 1 Get 1 Free Applied! 🎉</Text>
                <Text style={{ color: Colors.success, textAlign: 'center', marginTop: 4 }}>You saved ₹{bogoDiscount} on frames!</Text>
              </View>
            )}

            {/* Cart Items */}
            {items.map((item) => (
              <View key={item.id} style={styles.cartItem}>
                <View style={styles.itemImageContainer}>
                  <Image source={{ uri: item.product.images[0] }} style={{ width: 50, height: 25 }} resizeMode="contain" />
                </View>
                <View style={styles.itemDetails}>
                  <Text style={styles.itemName}>{item.product.name}</Text>

                  {item.lensSelection ? (
                    <View>
                      <Text style={styles.itemOptions}>
                        {item.lensSelection.powerType} + {item.lensSelection.lensType} Lens
                      </Text>
                      {item.lensSelection.prescriptionInfo && (
                        <Text style={styles.rxBadge}>
                          Rx: {item.lensSelection.prescriptionInfo}
                        </Text>
                      )}
                    </View>
                  ) : (
                    <Text style={styles.itemOptions}>Frame Only</Text>
                  )}

                  <Text style={styles.itemPrice}>
                    ₹{(item.product.price + (item.lensSelection?.lensPrice || 0)) * item.quantity}
                  </Text>
                </View>

                {/* Actions */}
                <View style={styles.itemActions}>
                  <TouchableOpacity onPress={() => removeFromCart(item.id)}>
                    <Ionicons name="trash-outline" size={20} color={Colors.danger} />
                  </TouchableOpacity>
                  <View style={styles.quantityControl}>
                    <TouchableOpacity onPress={() => updateQuantity(item.id, item.quantity - 1)}>
                      <Ionicons name="remove-circle-outline" size={24} color={Colors.primary} />
                    </TouchableOpacity>
                    <Text style={styles.quantityText}>{item.quantity}</Text>
                    <TouchableOpacity onPress={() => updateQuantity(item.id, item.quantity + 1)}>
                      <Ionicons name="add-circle-outline" size={24} color={Colors.primary} />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}

            {/* Coupons */}
            <View style={styles.couponSection}>
              <Ionicons name="ticket-outline" size={20} color={Colors.text} style={{ marginRight: 10 }} />
              <TextInput
                style={styles.couponInput}
                placeholder="Apply Coupon (e.g. SPECS50)"
                value={couponCode}
                onChangeText={setCouponCode}
                autoCapitalize="characters"
              />
              <TouchableOpacity onPress={applyCoupon}>
                <Text style={styles.applyText}>APPLY</Text>
              </TouchableOpacity>
            </View>

            {/* Bill Details */}
            <View style={styles.billSection}>
              <Text style={styles.billTitle}>Bill Details</Text>
              <View style={styles.billRow}>
                <Text style={styles.billKey}>Total Price</Text>
                <Text style={styles.billValue}>₹{subTotal}</Text>
              </View>
              {bogoDiscount > 0 && (
                <View style={styles.billRow}>
                  <Text style={styles.billKey}>Buy 1 Get 1 OFF</Text>
                  <Text style={[styles.billValue, { color: Colors.success }]}>- ₹{bogoDiscount}</Text>
                </View>
              )}
              {discount > 0 && (
                <View style={styles.billRow}>
                  <Text style={styles.billKey}>Coupon Discount</Text>
                  <Text style={[styles.billValue, { color: Colors.success }]}>- ₹{discount}</Text>
                </View>
              )}
              <View style={styles.billRow}>
                <Text style={styles.billKey}>Taxes & Fees</Text>
                <Text style={styles.billValue}>₹0</Text>
              </View>
              <View style={[styles.billRow, styles.billTotalRow]}>
                <Text style={styles.billTotalKey}>Total Amount</Text>
                <Text style={styles.billTotalValue}>₹{finalTotal}</Text>
              </View>
            </View>
          </>
        )}
      </ScrollView>

      {items.length > 0 && (
        <View style={styles.footer}>
          <View>
            <Text style={styles.footerTotal}>₹{finalTotal}</Text>
            <Text style={styles.footerSub}>View Detailed Bill</Text>
          </View>
          <TouchableOpacity
            style={styles.checkoutButton}
            onPress={() => router.push('/checkout')}
          >
            <Text style={styles.checkoutText}>Proceed</Text>
            <Ionicons name="arrow-forward" size={18} color={Colors.primary} style={{ marginLeft: 5 }} />
          </TouchableOpacity>
        </View>
      )}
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
  emptyContainer: { alignItems: 'center', justifyContent: 'center', marginTop: 100 },
  emptyText: { fontSize: 18, color: Colors.textLight, marginTop: 15, marginBottom: 20 },
  shopButton: { backgroundColor: Colors.primary, paddingHorizontal: 30, paddingVertical: 12, borderRadius: 8 },
  shopButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },

  cartItem: {
    backgroundColor: Colors.cardBackground, padding: 15, borderRadius: 12,
    flexDirection: 'row', marginBottom: 15, borderWidth: 1, borderColor: Colors.border,
  },
  itemImageContainer: {
    width: 60, height: 60, backgroundColor: '#F0F0F0', borderRadius: 8,
    justifyContent: 'center', alignItems: 'center', marginRight: 15,
  },
  itemDetails: { flex: 1 },
  itemName: { fontSize: 16, fontWeight: 'bold', color: Colors.text, marginBottom: 4 },
  itemOptions: { fontSize: 13, color: Colors.textLight, marginTop: 4 },
  rxBadge: {
    fontSize: 11,
    color: Colors.primary,
    fontWeight: '600',
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  itemPrice: { fontSize: 16, fontWeight: 'bold', color: Colors.text, marginTop: 8 },
  itemActions: { justifyContent: 'space-between', alignItems: 'flex-end' },
  quantityControl: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  quantityText: { marginHorizontal: 10, fontSize: 16, fontWeight: 'bold' },

  couponSection: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.cardBackground,
    padding: 15, borderRadius: 8, borderWidth: 1, borderColor: Colors.border, marginBottom: 20,
  },
  couponInput: { flex: 1, fontSize: 14, color: Colors.text },
  applyText: { color: Colors.primary, fontWeight: 'bold' },

  billSection: {
    backgroundColor: Colors.cardBackground, padding: 20, borderRadius: 12,
    borderWidth: 1, borderColor: Colors.border,
  },
  billTitle: { fontSize: 16, fontWeight: 'bold', borderBottomWidth: 1, borderBottomColor: Colors.border, paddingBottom: 10, marginBottom: 10 },
  billRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  billKey: { fontSize: 14, color: Colors.textLight },
  billValue: { fontSize: 14, color: Colors.text, fontWeight: '500' },
  billTotalRow: { borderTopWidth: 1, borderTopColor: Colors.border, marginTop: 10, paddingTop: 10 },
  billTotalKey: { fontSize: 16, fontWeight: 'bold', color: Colors.text },
  billTotalValue: { fontSize: 16, fontWeight: 'bold', color: Colors.text },

  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: Colors.cardBackground,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20,
    borderTopWidth: 1, borderTopColor: Colors.border, elevation: 10,
  },
  footerTotal: { fontSize: 20, fontWeight: 'bold', color: Colors.text },
  footerSub: { fontSize: 12, color: Colors.textLight },
  checkoutButton: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.secondary,
    paddingHorizontal: 25, paddingVertical: 12, borderRadius: 8,
  },
  checkoutText: { color: Colors.primary, fontSize: 16, fontWeight: 'bold' },
});
