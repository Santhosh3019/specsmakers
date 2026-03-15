import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Image, Animated, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { useCart } from '../context/CartContext';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const { itemCount } = useCart();
  const [searchQuery, setSearchQuery] = useState('');

  const navigateToListing = (category: string, gender: string = 'All') => {
    router.push({
      pathname: '/product-listing',
      params: { category, gender },
    });
  };

  const navigateToShape = (shape: string) => {
    router.push({
      pathname: '/product-listing',
      params: { shape },
    });
  };

  const handleSearch = () => {
    if (searchQuery.trim().length > 0) {
      router.push({
        pathname: '/product-listing',
        params: { search: searchQuery.trim() },
      });
    }
  };

  const handle1Plus1Offer = () => {
    router.push({
      pathname: '/product-listing',
      params: { category: 'Eyeglasses', offer: '1plus1', gender: 'All' },
    });
  };

  const renderSectionHeader = (title: string, subtitle?: string) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {subtitle && <Text style={styles.sectionSubtitle}>{subtitle}</Text>}
    </View>
  );

  // MATCHED images: correct person type per category
  const eyeglassCategories = [
    {
      name: 'Men',
      // Man wearing clear eyeglasses
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop',
      label: "Men's Frames"
    },
    {
      name: 'Women',
      // Woman wearing eyeglasses indoors
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop',
      label: "Women's Frames"
    },
    {
      name: 'Kids',
      // Child wearing glasses
      image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=300&auto=format&fit=crop',
      label: "Kids' Frames"
    },
    {
      name: 'On Sale',
      // Person with glasses
      image: 'https://images.unsplash.com/photo-1551415973-3d9bb6065448?q=80&w=300&auto=format&fit=crop',
      label: 'On Sale'
    },
  ];

  const sunglassCategories = [
    {
      name: 'Men',
      // Man wearing sunglasses
      image: 'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?q=80&w=300&auto=format&fit=crop',
      label: "Men's Sunglasses"
    },
    {
      name: 'Women',
      // Woman with sunglasses
      image: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?q=80&w=300&auto=format&fit=crop',
      label: "Women's Sunglasses"
    },
    {
      name: 'Kids',
      // Child with sunglasses
      image: 'https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?q=80&w=300&auto=format&fit=crop',
      label: "Kids' Sunglasses"
    },
    {
      name: 'On Sale',
      // Stylish sunglasses
      image: 'https://images.unsplash.com/photo-1511499767390-9033a0560017?q=80&w=300&auto=format&fit=crop',
      label: 'Sale'
    },
  ];

  const shapes = [
    { name: 'Rectangle', image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?q=80&w=400&auto=format&fit=crop' },
    { name: 'Square', image: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?q=80&w=400&auto=format&fit=crop' },
    { name: 'Round', image: 'https://images.unsplash.com/photo-1483412468200-72182dbbc544?q=80&w=400&auto=format&fit=crop' },
    { name: 'Cat-Eye', image: 'https://images.unsplash.com/photo-1533103130458-9f1504938927?q=80&w=400&auto=format&fit=crop' },
    { name: 'Aviator', image: 'https://images.unsplash.com/photo-1537944434965-cf4679d1a598?q=80&w=400&auto=format&fit=crop' },
  ];

  const offers = [
    { icon: '🕶️', title: 'Buy 1 Get 1 Free', sub: 'On all eyeglasses', color: '#0F265D' },
    { icon: '📦', title: 'Free Home Try-On', sub: '5 frames for 7 days', color: '#1a8c6b' },
    { icon: '🚚', title: 'Free Delivery', sub: 'On orders above ₹999', color: '#7b3fa0' },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Ionicons name="glasses-outline" size={28} color={Colors.secondary} />
          <Text style={styles.logoText}>Specsmaker</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="notifications-outline" size={24} color={Colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} onPress={() => router.push('/cart')}>
            <Ionicons name="cart-outline" size={26} color={Colors.text} />
            {itemCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{itemCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchWrapper}>
        <TouchableOpacity style={styles.searchContainer} onPress={() => {}}>
          <Ionicons name="search" size={20} color={Colors.textLight} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search frames, sunglasses..."
            placeholderTextColor={Colors.textLight}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={handleSearch} style={styles.searchBtn}>
              <Text style={styles.searchBtnText}>Search</Text>
            </TouchableOpacity>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Banner - 1+1 Offer */}
        <TouchableOpacity style={styles.heroBanner} onPress={handle1Plus1Offer} activeOpacity={0.9}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=800&auto=format&fit=crop' }}
            style={styles.bannerBgImage}
          />
          <View style={styles.bannerOverlay}>
            <View style={styles.bannerTag}>
              <Text style={styles.bannerTagText}>LIMITED OFFER</Text>
            </View>
            <Text style={styles.bannerHeading}>BUY 1 GET 1</Text>
            <Text style={styles.bannerHeading2}>FREE</Text>
            <Text style={styles.bannerSubText}>On Premium Specsmaker Eyewear</Text>
            <View style={styles.bannerCta}>
              <Text style={styles.bannerCtaText}>Shop Now  →</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Offer Pills */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.offerPills}>
          {offers.map((o, i) => (
            <View key={i} style={[styles.offerPill, { backgroundColor: o.color }]}>
              <Text style={styles.offerIcon}>{o.icon}</Text>
              <View>
                <Text style={styles.offerTitle}>{o.title}</Text>
                <Text style={styles.offerSub}>{o.sub}</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Eyeglasses Section */}
        {renderSectionHeader('EYEGLASSES', 'Find your perfect prescription frames')}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {eyeglassCategories.map((item) => (
            <TouchableOpacity
              key={item.name}
              style={styles.categoryCard}
              onPress={() => navigateToListing('Eyeglasses', item.name)}
            >
              <Image source={{ uri: item.image }} style={styles.categoryImage} />
              <View style={styles.categoryLabel}>
                <Text style={styles.categoryText}>{item.label}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Sunglasses Section */}
        {renderSectionHeader('SUNGLASSES', 'Style & UV protection combined')}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {sunglassCategories.map((item) => (
            <TouchableOpacity
              key={`sun-${item.name}`}
              style={styles.categoryCard}
              onPress={() => navigateToListing('Sunglasses', item.name)}
            >
              <Image source={{ uri: item.image }} style={styles.categoryImage} />
              <View style={styles.categoryLabel}>
                <Text style={styles.categoryText}>{item.label}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Trending Banner */}
        <TouchableOpacity
          style={styles.midBanner}
          onPress={() => navigateToListing('Eyeglasses', 'Men')}
          activeOpacity={0.9}
        >
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1556306535-0f09a537f0a3?q=80&w=700&auto=format&fit=crop' }}
            style={styles.midBannerImage}
          />
          <View style={styles.midBannerOverlay}>
            <Text style={styles.midBannerText}>Trending Now</Text>
            <Text style={styles.midBannerSub}>Explore new arrivals →</Text>
          </View>
        </TouchableOpacity>

        {/* Shop by Shape */}
        {renderSectionHeader('SHOP BY SHAPE', 'Discover frames that suit your face')}
        <View style={styles.shapeGrid}>
          {shapes.map((shape) => (
            <TouchableOpacity
              key={shape.name}
              style={styles.shapeCard}
              onPress={() => navigateToShape(shape.name)}
            >
              <Image source={{ uri: shape.image }} style={styles.shapeImage} resizeMode="cover" />
              <View style={styles.shapeOverlay}>
                <Text style={styles.shapeText}>{shape.name}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 12,
    paddingTop: 30, // Lowered logo
    backgroundColor: Colors.cardBackground,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.primary,
    marginLeft: 8,
    letterSpacing: 0.5,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtn: {
    padding: 6,
    marginLeft: 8,
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: Colors.sale,
    borderRadius: 9,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  searchWrapper: {
    padding: 10,
    backgroundColor: Colors.cardBackground,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 15,
    color: Colors.text,
  },
  searchBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  searchBtnText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
  },
  // Hero Banner
  heroBanner: {
    margin: 12,
    borderRadius: 16,
    overflow: 'hidden',
    height: 200,
  },
  bannerBgImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  bannerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(10, 30, 80, 0.62)',
    padding: 22,
    justifyContent: 'center',
  },
  bannerTag: {
    backgroundColor: Colors.secondary,
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 3,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  bannerTagText: {
    color: Colors.primary,
    fontWeight: 'bold',
    fontSize: 11,
    letterSpacing: 1,
  },
  bannerHeading: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '900',
    lineHeight: 36,
  },
  bannerHeading2: {
    color: Colors.secondary,
    fontSize: 32,
    fontWeight: '900',
    lineHeight: 36,
    marginBottom: 8,
  },
  bannerSubText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 14,
    marginBottom: 12,
  },
  bannerCta: {
    backgroundColor: Colors.secondary,
    alignSelf: 'flex-start',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 7,
  },
  bannerCtaText: {
    color: Colors.primary,
    fontWeight: 'bold',
    fontSize: 14,
  },
  // Offer Pills
  offerPills: {
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  offerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginRight: 10,
    minWidth: 180,
  },
  offerIcon: { fontSize: 22, marginRight: 10 },
  offerTitle: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
  offerSub: { color: 'rgba(255,255,255,0.75)', fontSize: 11 },
  // Section
  sectionHeader: {
    paddingHorizontal: 15,
    paddingTop: 20,
    paddingBottom: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.text,
    letterSpacing: 0.5,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: Colors.textLight,
    marginTop: 2,
  },
  horizontalScroll: {
    paddingHorizontal: 10,
    marginBottom: 5,
  },
  categoryCard: {
    width: 120,
    height: 150,
    marginHorizontal: 5,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#e0e0e0',
  },
  categoryImage: {
    width: '100%',
    height: '100%',
  },
  categoryLabel: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  categoryText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  // Mid Banner
  midBanner: {
    margin: 12,
    borderRadius: 14,
    overflow: 'hidden',
    height: 130,
  },
  midBannerImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  midBannerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  midBannerText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  midBannerSub: {
    color: Colors.secondary,
    fontSize: 14,
    marginTop: 4,
  },
  // Shape Grid
  shapeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    justifyContent: 'space-between',
  },
  shapeCard: {
    width: '31%',
    height: 90,
    marginBottom: 10,
    borderRadius: 10,
    overflow: 'hidden',
  },
  shapeImage: {
    width: '100%',
    height: '100%',
  },
  shapeOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.40)',
    justifyContent: 'flex-end',
    padding: 6,
  },
  shapeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
});
