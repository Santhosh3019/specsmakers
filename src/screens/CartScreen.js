import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

export default function CartScreen({ navigation }) {
  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
        <Ionicons name="arrow-back" size={24} color={COLORS.text} />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>My Cart</Text>
      <View style={{width: 24}} /> 
    </View>
  );

  const renderCartItem = () => (
    <View style={styles.cartCard}>
      <View style={styles.cartContent}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=400' }} style={styles.productImage} />
        </View>
        <View style={styles.itemInfo}>
          <Text style={styles.itemTitle}>Classic Aviator - Gold</Text>
          <Text style={styles.itemLens}>Standard Anti-Glare Lenses</Text>
          
          <View style={styles.priceRow}>
            <Text style={styles.price}>₹1299</Text>
            <Text style={styles.originalPrice}>₹1999</Text>
          </View>
          
          <View style={styles.qtyContainer}>
            <TouchableOpacity style={styles.qtyBtn}>
              <Ionicons name="remove" size={16} color={COLORS.text} />
            </TouchableOpacity>
            <Text style={styles.qtyText}>1</Text>
            <TouchableOpacity style={styles.qtyBtn}>
              <Ionicons name="add" size={16} color={COLORS.text} />
            </TouchableOpacity>
          </View>
        </View>
        <TouchableOpacity style={styles.deleteBtn}>
          <Ionicons name="trash-outline" size={20} color={COLORS.error} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.offerBanner}>
        <Ionicons name="ticket" size={16} color={COLORS.badgeText} />
        <Text style={styles.offerBannerText}>'Buy 1 Get 1 Free' offer unlocked! Add another frame.</Text>
      </View>
    </View>
  );

  const renderCouponSection = () => (
    <View style={styles.couponContainer}>
      <Ionicons name="pricetag-outline" size={20} color={COLORS.textLight} />
      <TextInput 
        style={styles.couponInput} 
        placeholder="Apply Promo Code" 
        placeholderTextColor={COLORS.textLight}
      />
      <TouchableOpacity style={styles.applyBtn}>
        <Text style={styles.applyBtnText}>Apply</Text>
      </TouchableOpacity>
    </View>
  );

  const renderBillDetails = () => (
    <View style={styles.billCard}>
      <Text style={styles.billTitle}>Bill Details</Text>
      
      <View style={styles.billRow}>
        <Text style={styles.billText}>Item Total</Text>
        <Text style={styles.billValue}>₹1999</Text>
      </View>
      <View style={styles.billRow}>
        <Text style={styles.billText}>Store Discount</Text>
        <Text style={[styles.billValue, { color: COLORS.accent }]}>- ₹700</Text>
      </View>
      <View style={styles.billRow}>
        <Text style={styles.billText}>Taxes & Fees</Text>
        <Text style={styles.billValue}>₹120</Text>
      </View>
      
      <View style={styles.divider} />
      
      <View style={styles.billRow}>
        <Text style={styles.totalText}>To Pay</Text>
        <Text style={styles.totalValue}>₹1419</Text>
      </View>

      <View style={styles.savingsBanner}>
        <Text style={styles.savingsText}>You are saving ₹700 on this order!</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {renderHeader()}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {renderCartItem()}
        {renderCouponSection()}
        {renderBillDetails()}
      </ScrollView>

      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.bottomTotalText}>Total</Text>
          <Text style={styles.bottomTotalValue}>₹1419</Text>
        </View>
        <TouchableOpacity style={styles.checkoutBtn} onPress={() => navigation.navigate('Booking')}>
          <Text style={styles.checkoutBtnText}>Proceed to Booking</Text>
          <Ionicons name="arrow-forward" size={18} color={COLORS.white} style={{marginLeft: 8}} />
        </TouchableOpacity>
      </View>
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
  cartCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cartContent: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  imageContainer: {
    width: 80,
    height: 80,
    backgroundColor: COLORS.background,
    borderRadius: 12,
    overflow: 'hidden',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  itemInfo: {
    flex: 1,
    marginLeft: 12,
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  itemLens: {
    fontSize: 12,
    color: COLORS.textLight,
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  price: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
    marginRight: 6,
  },
  originalPrice: {
    fontSize: 13,
    color: COLORS.textLight,
    textDecorationLine: 'line-through',
  },
  qtyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    alignSelf: 'flex-start',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  qtyBtn: {
    padding: 6,
    paddingHorizontal: 10,
  },
  qtyText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    paddingHorizontal: 8,
  },
  deleteBtn: {
    padding: 4,
  },
  offerBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.badgeBackground,
    padding: 10,
    borderRadius: 8,
  },
  offerBannerText: {
    color: COLORS.badgeText,
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 8,
    flex: 1,
  },
  couponContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 54,
    marginBottom: 24,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  couponInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 15,
    color: COLORS.text,
  },
  applyBtn: {},
  applyBtnText: {
    color: COLORS.secondary,
    fontWeight: '700',
    fontSize: 15,
  },
  billCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  billTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 16,
  },
  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  billText: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  billValue: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.text,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 12,
  },
  totalText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
  },
  savingsBanner: {
    backgroundColor: '#E8F5E9',
    padding: 10,
    borderRadius: 8,
    marginTop: 16,
    alignItems: 'center',
  },
  savingsText: {
    color: '#2E7D32',
    fontWeight: '600',
    fontSize: 13,
  },
  bottomBar: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bottomTotalText: {
    fontSize: 12,
    color: COLORS.textLight,
    marginBottom: 2,
  },
  bottomTotalValue: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
  },
  checkoutBtn: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
  },
  checkoutBtnText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 15,
  }
});
