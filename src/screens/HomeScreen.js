import React from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Image, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

const CATEGORIES = [
  { id: '1', title: 'Eyeglasses', icon: 'glasses-outline' },
  { id: '2', title: 'Sunglasses', icon: 'sunny-outline' },
  { id: '3', title: 'Contact Lenses', icon: 'eye-outline' },
  { id: '4', title: 'Reading Glasses', icon: 'book-outline' },
];

const FEATURED = [
  { id: '1', title: 'Aviator Classic', price: '₹1299', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=400' },
  { id: '2', title: 'Retro Square', price: '₹999', image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&q=80&w=400' },
  { id: '3', title: 'Round Vintage', price: '₹1499', image: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&q=80&w=400' },
];

export default function HomeScreen({ navigation }) {
  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.brandText}>Specsmaker <Text style={{color: COLORS.secondary}}>- EyeTry</Text></Text>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={COLORS.textLight} />
        <TextInput 
          style={styles.searchInput} 
          placeholder="Search for frames, sunglasses..." 
          placeholderTextColor={COLORS.textLight}
        />
      </View>
    </View>
  );

  const renderBanners = () => (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bannerScroll} contentContainerStyle={styles.bannerContent}>
      <View style={[styles.bannerCard, { backgroundColor: COLORS.primary }]}>
        <View style={styles.bannerTextContainer}>
          <Text style={styles.bannerTitle}>Buy 1 Get 1 Free</Text>
          <Text style={styles.bannerSub}>On all premium frames</Text>
          <TouchableOpacity style={styles.bannerBtn}>
            <Text style={styles.bannerBtnText}>Shop Now</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={[styles.bannerCard, { backgroundColor: COLORS.secondary }]}>
        <View style={styles.bannerTextContainer}>
          <Text style={styles.bannerTitle}>2 Pairs @ ₹999</Text>
          <Text style={styles.bannerSub}>Clearance Sale</Text>
          <TouchableOpacity style={[styles.bannerBtn, { backgroundColor: COLORS.primary }]}>
            <Text style={[styles.bannerBtnText, { color: COLORS.white }]}>Explore</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );

  const renderCategories = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Shop by Category</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryContent}>
        {CATEGORIES.map(cat => (
          <TouchableOpacity key={cat.id} style={styles.categoryItem}>
            <View style={styles.categoryIconCircle}>
              <Ionicons name={cat.icon} size={28} color={COLORS.primary} />
            </View>
            <Text style={styles.categoryText}>{cat.title}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderFeatured = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Trending Frames</Text>
        <TouchableOpacity>
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.featuredContent}>
        {FEATURED.map(item => (
          <TouchableOpacity key={item.id} style={styles.productCard} onPress={() => navigation.navigate('Shop')}>
            <View style={styles.imageContainer}>
              <Image source={{uri: item.image}} style={styles.productImage} />
              <View style={styles.favoriteBtn}>
                 <Ionicons name="heart-outline" size={20} color={COLORS.text} />
              </View>
            </View>
            <View style={styles.productInfo}>
              <Text style={styles.productTitle} numberOfLines={1}>{item.title}</Text>
              <Text style={styles.productPrice}>{item.price}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderVirtualTryOnCta = () => (
    <View style={styles.ctaContainer}>
      <View style={styles.ctaCard}>
        <View style={styles.ctaTextContainer}>
          <Text style={styles.ctaTitle}>Not sure what fits?</Text>
          <Text style={styles.ctaSub}>Use our AR camera to try frames instantly.</Text>
        </View>
        <TouchableOpacity style={styles.ctaButton} onPress={() => navigation.navigate('TryOn')}>
          <Ionicons name="scan" size={20} color={COLORS.white} />
          <Text style={styles.ctaButtonText}>Try Virtually</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {renderHeader()}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {renderBanners()}
        {renderCategories()}
        {renderVirtualTryOnCta()}
        {renderFeatured()}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  brandText: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.primary,
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: COLORS.text,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  bannerScroll: {
    marginTop: 20,
  },
  bannerContent: {
    paddingHorizontal: 15,
  },
  bannerCard: {
    width: 300,
    height: 160,
    marginHorizontal: 5,
    borderRadius: 20,
    padding: 24,
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  bannerTextContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  bannerTitle: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  bannerSub: {
    color: COLORS.white,
    opacity: 0.9,
    fontSize: 14,
    marginBottom: 16,
  },
  bannerBtn: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  bannerBtnText: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 14,
  },
  section: {
    marginTop: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  seeAll: {
    color: COLORS.secondary,
    fontWeight: '600',
    fontSize: 14,
  },
  categoryContent: {
    paddingHorizontal: 15,
  },
  categoryItem: {
    alignItems: 'center',
    marginHorizontal: 10,
    width: 80,
  },
  categoryIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  categoryText: {
    fontSize: 12,
    color: COLORS.text,
    textAlign: 'center',
    fontWeight: '500',
  },
  featuredContent: {
    paddingHorizontal: 15,
  },
  productCard: {
    width: 160,
    marginHorizontal: 5,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 12,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    marginBottom: 10,
  },
  imageContainer: {
    width: '100%',
    height: 120,
    backgroundColor: COLORS.background,
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  favoriteBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 4,
  },
  productInfo: {
    paddingHorizontal: 4,
  },
  productTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.accent,
  },
  ctaContainer: {
    paddingHorizontal: 20,
    marginTop: 32,
  },
  ctaCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ctaTextContainer: {
    flex: 1,
    marginRight: 16,
  },
  ctaTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 4,
  },
  ctaSub: {
    fontSize: 13,
    color: COLORS.white,
    opacity: 0.8,
  },
  ctaButton: {
    backgroundColor: COLORS.secondary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
  },
  ctaButtonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    marginLeft: 8,
    fontSize: 14,
  }
});
