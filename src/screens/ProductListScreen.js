import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

const FILTERS = ['Gender', 'Shape', 'Price', 'Color', 'Material', 'Style'];

const PRODUCTS = [
  { id: '1', title: 'Matte Black Rectangle', price: '₹1499', originalPrice: '₹2499', discount: '40% OFF', rating: '4.8', reviews: '124', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=400' },
  { id: '2', title: 'Classic Aviator', price: '₹1299', originalPrice: '₹1999', discount: '35% OFF', rating: '4.9', reviews: '342', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=400' },
  { id: '3', title: 'Transparent Round', price: '₹999', originalPrice: '₹1499', discount: '33% OFF', rating: '4.5', reviews: '89', image: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&q=80&w=400' },
  { id: '4', title: 'Tortoiseshell Cat Eye', price: '₹1799', originalPrice: '₹2999', discount: '40% OFF', rating: '4.7', reviews: '210', image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&q=80&w=400' },
  { id: '5', title: 'Silver Rimless', price: '₹2499', originalPrice: '₹3499', discount: '28% OFF', rating: '4.6', reviews: '56', image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&q=80&w=400' },
  { id: '6', title: 'Blue Block Standard', price: '₹899', originalPrice: '₹1299', discount: '30% OFF', rating: '4.3', reviews: '412', image: 'https://images.unsplash.com/photo-1582142339665-6800d33dca37?auto=format&fit=crop&q=80&w=400' },
];

export default function ProductListScreen({ navigation }) {
  const [activeFilter, setActiveFilter] = useState(null);

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Eyeglasses</Text>
      <View style={styles.headerIcons}>
        <TouchableOpacity style={styles.iconBtn}>
           <Ionicons name="search" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconBtn}>
           <Ionicons name="options" size={24} color={COLORS.text} />
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderFilters = () => (
    <View style={styles.filterContainer}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
        <TouchableOpacity style={styles.filterSortBtn}>
           <Ionicons name="swap-vertical" size={16} color={COLORS.text} />
           <Text style={styles.filterSortText}>Sort</Text>
        </TouchableOpacity>
        <View style={styles.filterDivider} />
        {FILTERS.map((filter, index) => (
          <TouchableOpacity 
            key={index} 
            style={[styles.filterChip, activeFilter === filter && styles.filterChipActive]}
            onPress={() => setActiveFilter(activeFilter === filter ? null : filter)}
          >
            <Text style={[styles.filterChipText, activeFilter === filter && styles.filterChipTextActive]}>
              {filter}
            </Text>
            <Ionicons name="chevron-down" size={14} color={activeFilter === filter ? COLORS.white : COLORS.textLight} style={{marginLeft: 4}} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderProduct = ({ item }) => (
    <TouchableOpacity style={styles.productCard} onPress={() => navigation.navigate('Cart')}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image }} style={styles.productImage} />
        <View style={styles.badgeContainer}>
           <Text style={styles.badgeText}>{item.discount}</Text>
        </View>
        <TouchableOpacity style={styles.favoriteBtn}>
           <Ionicons name="heart-outline" size={20} color={COLORS.text} />
        </TouchableOpacity>
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.productTitle} numberOfLines={2}>{item.title}</Text>
        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={12} color={COLORS.secondary} />
          <Text style={styles.ratingText}>{item.rating} ({item.reviews})</Text>
        </View>
        <View style={styles.priceContainer}>
          <Text style={styles.priceText}>{item.price}</Text>
          <Text style={styles.originalPriceText}>{item.originalPrice}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.tryOnBtn} onPress={() => navigation.navigate('TryOn')}>
         <Ionicons name="scan" size={16} color={COLORS.primary} />
         <Text style={styles.tryOnBtnText}>Virtual Try On</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {renderHeader()}
      {renderFilters()}
      <FlatList
        data={PRODUCTS}
        numColumns={2}
        keyExtractor={item => item.id}
        renderItem={renderProduct}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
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
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
  },
  headerIcons: {
    flexDirection: 'row',
  },
  iconBtn: {
    marginLeft: 16,
  },
  filterContainer: {
    backgroundColor: COLORS.white,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  filterScroll: {
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  filterSortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  filterSortText: {
    fontWeight: '600',
    color: COLORS.text,
    marginLeft: 4,
  },
  filterDivider: {
    width: 1,
    height: 20,
    backgroundColor: COLORS.border,
    marginHorizontal: 8,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 100,
    backgroundColor: COLORS.background,
    marginRight: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterChipText: {
    fontSize: 13,
    color: COLORS.textLight,
    fontWeight: '500',
  },
  filterChipTextActive: {
    color: COLORS.white,
  },
  listContent: {
    padding: 10,
    paddingBottom: 40,
  },
  productCard: {
    flex: 1,
    margin: 6,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 8,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: COLORS.background,
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  badgeContainer: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: COLORS.badgeBackground,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.badgeText,
  },
  favoriteBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 6,
  },
  infoContainer: {
    paddingHorizontal: 4,
  },
  productTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
    height: 36,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingText: {
    fontSize: 11,
    color: COLORS.textLight,
    marginLeft: 4,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  priceText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginRight: 6,
  },
  originalPriceText: {
    fontSize: 12,
    color: COLORS.textLight,
    textDecorationLine: 'line-through',
  },
  tryOnBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.primary + '20', // Add slight transparency
  },
  tryOnBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginLeft: 4,
  }
});
