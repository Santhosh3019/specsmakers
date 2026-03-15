import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';

const { width } = Dimensions.get('window');

// Gallery images per product - realistic shots of people wearing glasses
const galleryImages: Record<string, string[]> = {
  men: [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=600&auto=format&fit=crop',
  ],
  women: [
    'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1509695507497-903c140c43b0?q=80&w=600&auto=format&fit=crop',
  ],
  default: [
    'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1509695507497-903c140c43b0?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?q=80&w=600&auto=format&fit=crop',
  ],
  kids: [
    'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=600&auto=format&fit=crop',
  ],
};

const colorOptions = [
  { name: 'Matte Black', hex: '#222222' },
  { name: 'Gunmetal', hex: '#556677' },
  { name: 'Navy Blue', hex: '#142850' },
  { name: 'Tortoise', hex: '#8B4513' },
];

const reviews = [
  { name: 'Rajesh M.', rating: 5, comment: 'Perfect fit! The frames are lightweight and very comfortable for daily use.', date: '2 days ago' },
  { name: 'Priya K.', rating: 4, comment: 'Loved the quality and the look. Delivery was fast!', date: '1 week ago' },
  { name: 'Arjun S.', rating: 5, comment: 'Great frames at an amazing price. Highly recommend Specsmaker!', date: '2 weeks ago' },
];

export default function ProductDetailsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [activeColor, setActiveColor] = useState(colorOptions[0]);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const productName = params.name as string || 'Specsmaker Classic 01';
  const productId = params.id as string || 'prod-default';

  // Determine gender from product name to use appropriate gallery
  const isWomen = productName.toLowerCase().includes('chic') || productName.toLowerCase().includes('aria') || productName.toLowerCase().includes('luna') || productName.toLowerCase().includes('vela');
  const isKids = productName.toLowerCase().includes('kids') || productName.toLowerCase().includes('joy') || productName.toLowerCase().includes('star');
  const galleryKey = isKids ? 'kids' : isWomen ? 'women' : productName.toLowerCase().includes('sun') ? 'default' : 'men';

  const paramImage = params.image as string;
  const images = paramImage
    ? [paramImage, ...galleryImages[galleryKey].slice(0, 2)]
    : galleryImages[galleryKey];

  const price = 1500;
  const originalPrice = 3000;
  const discount = Math.round((1 - price / originalPrice) * 100);

  const renderStars = (count: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Ionicons key={i} name={i < count ? 'star' : 'star-outline'} size={14} color="#FFC107" />
    ));
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerBrand}>Specsmaker</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconButton} onPress={() => setIsWishlisted(!isWishlisted)}>
            <Ionicons name={isWishlisted ? 'heart' : 'heart-outline'} size={24} color={isWishlisted ? Colors.danger : Colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton} onPress={() => router.push('/cart')}>
            <Ionicons name="cart-outline" size={24} color={Colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Main Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: images[activeImageIndex] }} style={styles.mainImage} resizeMode="cover" />
          <View style={styles.badgeRow}>
            <View style={styles.bestsellerBadge}>
              <Text style={styles.bestsellerText}>⭐ Bestseller</Text>
            </View>
            <View style={styles.discountBadge}>
              <Text style={styles.discountBadgeText}>{discount}% OFF</Text>
            </View>
          </View>
        </View>

        {/* Thumbnail Gallery */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.thumbRow}>
          {images.map((img, idx) => (
            <TouchableOpacity
              key={idx}
              onPress={() => setActiveImageIndex(idx)}
              style={[styles.thumb, activeImageIndex === idx && styles.thumbActive]}
            >
              <Image source={{ uri: img }} style={styles.thumbImage} resizeMode="cover" />
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Product Info */}
        <View style={styles.infoSection}>
          <Text style={styles.productName}>{productName}</Text>
          <Text style={styles.productSubtext}>Rectangle • Specsmaker Originals</Text>

          <View style={styles.ratingRow}>
            <View style={styles.stars}>
              {renderStars(5)}
            </View>
            <Text style={styles.ratingText}>4.8 (128 reviews)</Text>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.price}>₹{price}</Text>
            <Text style={styles.originalPrice}>₹{originalPrice}</Text>
            <View style={styles.discountLabel}>
              <Text style={styles.discountLabelText}>{discount}% OFF</Text>
            </View>
          </View>
          <Text style={styles.taxText}>inclusive of all taxes</Text>

          {/* Free delivery banner */}
          <View style={styles.deliveryBadge}>
            <Ionicons name="car-outline" size={16} color={Colors.success} />
            <Text style={styles.deliveryText}>Free delivery &  easy 15-day returns</Text>
          </View>
        </View>

        {/* Color Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Frame Color: <Text style={{ color: Colors.primary }}>{activeColor.name}</Text></Text>
          <View style={styles.colorRow}>
            {colorOptions.map((c) => (
              <TouchableOpacity
                key={c.name}
                style={[styles.colorOption, activeColor.name === c.name && styles.colorOptionActive]}
                onPress={() => setActiveColor(c)}
              >
                <View style={[styles.colorCircle, { backgroundColor: c.hex }]} />
                <Text style={[styles.colorText, activeColor.name === c.name && { color: Colors.primary, fontWeight: 'bold' }]}>{c.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Specifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Technical Details</Text>
          {[
            { key: 'Frame Width', val: '138 mm' },
            { key: 'Frame Material', val: 'Premium TR90' },
            { key: 'Size', val: 'Medium (fits most faces)' },
            { key: 'Weight', val: '18g' },
            { key: 'Brand', val: 'Specsmaker Collections' },
            { key: 'Warranty', val: '1 Year Manufacturing' },
          ].map(row => (
            <View key={row.key} style={styles.specRow}>
              <Text style={styles.specKey}>{row.key}</Text>
              <Text style={styles.specVal}>{row.val}</Text>
            </View>
          ))}
        </View>

        {/* Reviews */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Customer Reviews</Text>
          {reviews.map((r, i) => (
            <View key={i} style={styles.reviewCard}>
              <View style={styles.reviewHeader}>
                <View style={styles.reviewAvatar}>
                  <Text style={styles.reviewAvatarText}>{r.name[0]}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.reviewName}>{r.name}</Text>
                  <View style={{ flexDirection: 'row' }}>{renderStars(r.rating)}</View>
                </View>
                <Text style={styles.reviewDate}>{r.date}</Text>
              </View>
              <Text style={styles.reviewComment}>{r.comment}</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Sticky Action Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.arButton}
          onPress={() => router.push({ pathname: '/virtual-try-on', params: { id: productId, image: images[0] } })}
        >
          <Ionicons name="glasses-outline" size={20} color={Colors.primary} />
          <Text style={styles.arButtonText}>Try On</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.lensButton}
          onPress={() => router.push({
            pathname: '/lens-selection',
            params: { productId, price, name: productName }
          })}
        >
          <Text style={styles.lensButtonText}>Select Lenses  →</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    padding: 15, backgroundColor: Colors.cardBackground,
    borderBottomWidth: 1, borderBottomColor: Colors.border
  },
  headerBrand: { fontSize: 18, fontWeight: 'bold', color: Colors.primary },
  headerActions: { flexDirection: 'row', gap: 5 },
  iconButton: { padding: 5 },
  scrollContent: { paddingBottom: 20 },
  imageContainer: { height: 300, backgroundColor: '#f5f5f5', position: 'relative' },
  mainImage: { width: '100%', height: '100%' },
  badgeRow: { position: 'absolute', top: 12, left: 12, right: 12, flexDirection: 'row', justifyContent: 'space-between' },
  bestsellerBadge: { backgroundColor: Colors.secondary, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6 },
  bestsellerText: { color: Colors.primary, fontWeight: 'bold', fontSize: 12 },
  discountBadge: { backgroundColor: Colors.sale, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6 },
  discountBadgeText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
  thumbRow: { paddingHorizontal: 12, paddingVertical: 10, backgroundColor: Colors.cardBackground },
  thumb: { width: 60, height: 60, borderRadius: 8, overflow: 'hidden', marginRight: 8, borderWidth: 2, borderColor: 'transparent' },
  thumbActive: { borderColor: Colors.primary },
  thumbImage: { width: '100%', height: '100%' },
  infoSection: { backgroundColor: Colors.cardBackground, padding: 20, marginTop: 8 },
  productName: { fontSize: 20, fontWeight: 'bold', color: Colors.text, marginBottom: 4 },
  productSubtext: { fontSize: 14, color: Colors.textLight, marginBottom: 10 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  stars: { flexDirection: 'row', marginRight: 8 },
  ratingText: { fontSize: 13, color: Colors.textLight },
  priceRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  price: { fontSize: 26, fontWeight: 'bold', color: Colors.text, marginRight: 10 },
  originalPrice: { fontSize: 16, color: Colors.textLight, textDecorationLine: 'line-through', marginRight: 10 },
  discountLabel: { backgroundColor: '#e8f5e9', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  discountLabelText: { color: Colors.success, fontWeight: 'bold', fontSize: 13 },
  taxText: { fontSize: 12, color: Colors.textLight, marginBottom: 12 },
  deliveryBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f0faf5', padding: 10, borderRadius: 8 },
  deliveryText: { color: Colors.success, fontSize: 13, marginLeft: 8, fontWeight: '500' },
  section: { backgroundColor: Colors.cardBackground, padding: 20, marginTop: 8 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: Colors.text, marginBottom: 15 },
  colorRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  colorOption: {
    flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: Colors.border,
    borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8,
  },
  colorOptionActive: { borderColor: Colors.primary, backgroundColor: '#F0F4FF' },
  colorCircle: { width: 16, height: 16, borderRadius: 8, marginRight: 8, borderWidth: 1, borderColor: '#ddd' },
  colorText: { fontSize: 13, color: Colors.text },
  specRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: Colors.border },
  specKey: { fontSize: 14, color: Colors.textLight, flex: 1 },
  specVal: { fontSize: 14, color: Colors.text, fontWeight: '500', flex: 1, textAlign: 'right' },
  reviewCard: { backgroundColor: '#f9f9f9', borderRadius: 10, padding: 12, marginBottom: 10 },
  reviewHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  reviewAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  reviewAvatarText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  reviewName: { fontSize: 14, fontWeight: 'bold', color: Colors.text, marginBottom: 2 },
  reviewDate: { fontSize: 11, color: Colors.textLight },
  reviewComment: { fontSize: 14, color: Colors.text, lineHeight: 20 },
  bottomBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: Colors.cardBackground, flexDirection: 'row',
    padding: 15, borderTopWidth: 1, borderTopColor: Colors.border,
    elevation: 10, shadowColor: '#000', shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08, shadowRadius: 5,
  },
  arButton: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: Colors.primary, borderRadius: 10, marginRight: 10, paddingVertical: 14,
  },
  arButtonText: { color: Colors.primary, fontSize: 15, fontWeight: 'bold', marginLeft: 6 },
  lensButton: {
    flex: 2, backgroundColor: Colors.secondary, alignItems: 'center',
    justifyContent: 'center', borderRadius: 10, paddingVertical: 14,
  },
  lensButtonText: { color: Colors.primary, fontSize: 15, fontWeight: 'bold' },
});
