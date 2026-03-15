import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, Modal, TextInput } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { Product } from '../constants/types';
import { useCart } from '../context/CartContext';
import { Loader } from '../components/Loader';

// ── Matched images: person wearing the right type of eyewear ──────────────────
const ALL_PRODUCTS: Product[] = [
  // Men Eyeglasses
  { id: 'me-0', name: 'Specsmaker Pro Classic', price: 1299, originalPrice: 2599, category: 'Eyeglasses' as any, gender: 'Men' as any, shape: 'Rectangle' as any, color: 'Matte Black', size: 'Medium' as any, frameWidth: 138, images: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=500&auto=format&fit=crop'], isTryOnAvailable: true, isWishlisted: false },
  { id: 'me-1', name: 'Specsmaker Pro Bold',    price: 1499, originalPrice: 2999, category: 'Eyeglasses' as any, gender: 'Men' as any, shape: 'Square' as any,     color: 'Gunmetal',   size: 'Medium' as any, frameWidth: 140, images: ['https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=500&auto=format&fit=crop'], isTryOnAvailable: true, isWishlisted: false },
  { id: 'me-2', name: 'Specsmaker Pro Slim',    price: 1699, originalPrice: 3399, category: 'Eyeglasses' as any, gender: 'Men' as any, shape: 'Round' as any,      color: 'Navy Blue',  size: 'Medium' as any, frameWidth: 136, images: ['https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=500&auto=format&fit=crop'], isTryOnAvailable: true, isWishlisted: false },
  { id: 'me-3', name: 'Specsmaker Pro Urban',   price: 1899, originalPrice: 3799, category: 'Eyeglasses' as any, gender: 'Men' as any, shape: 'Rectangle' as any, color: 'Tortoise',   size: 'Large' as any,  frameWidth: 142, images: ['https://images.unsplash.com/photo-1463453091185-61582044d556?q=80&w=500&auto=format&fit=crop'], isTryOnAvailable: true, isWishlisted: false },
  { id: 'me-4', name: 'Specsmaker Pro Elite',   price: 2099, originalPrice: 4199, category: 'Eyeglasses' as any, gender: 'Men' as any, shape: 'Aviator' as any,   color: 'Gold',       size: 'Large' as any,  frameWidth: 144, images: ['https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=500&auto=format&fit=crop'], isTryOnAvailable: true, isWishlisted: false },

  // Women Eyeglasses
  { id: 'we-0', name: 'Specsmaker Chic Aria',   price: 1399, originalPrice: 2799, category: 'Eyeglasses' as any, gender: 'Women' as any, shape: 'Cat-Eye' as any,   color: 'Rose Gold',    size: 'Small' as any, frameWidth: 132, images: ['https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=500&auto=format&fit=crop'], isTryOnAvailable: true, isWishlisted: false },
  { id: 'we-1', name: 'Specsmaker Chic Nova',   price: 1599, originalPrice: 3199, category: 'Eyeglasses' as any, gender: 'Women' as any, shape: 'Round' as any,      color: 'Lilac',        size: 'Small' as any, frameWidth: 130, images: ['https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=500&auto=format&fit=crop'], isTryOnAvailable: true, isWishlisted: false },
  { id: 'we-2', name: 'Specsmaker Chic Luna',   price: 1799, originalPrice: 3599, category: 'Eyeglasses' as any, gender: 'Women' as any, shape: 'Rectangle' as any, color: 'Pearl White',  size: 'Small' as any, frameWidth: 134, images: ['https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=500&auto=format&fit=crop'], isTryOnAvailable: true, isWishlisted: false },
  { id: 'we-3', name: 'Specsmaker Chic Iris',   price: 1999, originalPrice: 3999, category: 'Eyeglasses' as any, gender: 'Women' as any, shape: 'Cat-Eye' as any,   color: 'Burgundy',     size: 'Small' as any, frameWidth: 133, images: ['https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=500&auto=format&fit=crop'], isTryOnAvailable: true, isWishlisted: false },

  // Men Sunglasses
  { id: 'ms-0', name: 'Specsmaker Sun Drift',   price: 1799, originalPrice: 3599, category: 'Sunglasses' as any, gender: 'Men' as any, shape: 'Aviator' as any,   color: 'Smoke',       size: 'Large' as any, frameWidth: 144, images: ['https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=500&auto=format&fit=crop'], isTryOnAvailable: true, isWishlisted: false },
  { id: 'ms-1', name: 'Specsmaker Sun Blaze',   price: 2099, originalPrice: 4199, category: 'Sunglasses' as any, gender: 'Men' as any, shape: 'Wayfarer' as any,  color: 'Mirror Gold', size: 'Large' as any, frameWidth: 146, images: ['https://images.unsplash.com/photo-1537944434965-cf4679d1a598?q=80&w=500&auto=format&fit=crop'], isTryOnAvailable: true, isWishlisted: false },
  { id: 'ms-2', name: 'Specsmaker Sun Storm',   price: 2399, originalPrice: 4799, category: 'Sunglasses' as any, gender: 'Men' as any, shape: 'Wayfarer' as any,  color: 'Matt Black',  size: 'Large' as any, frameWidth: 145, images: ['https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?q=80&w=500&auto=format&fit=crop'], isTryOnAvailable: true, isWishlisted: false },

  // Women Sunglasses
  { id: 'ws-0', name: 'Specsmaker Sun Vela',    price: 1899, originalPrice: 3799, category: 'Sunglasses' as any, gender: 'Women' as any, shape: 'Cat-Eye' as any,  color: 'Champagne',   size: 'Medium' as any, frameWidth: 136, images: ['https://images.unsplash.com/photo-1504703395950-b89145a5425b?q=80&w=500&auto=format&fit=crop'], isTryOnAvailable: true, isWishlisted: false },
  { id: 'ws-1', name: 'Specsmaker Sun Glam',    price: 2199, originalPrice: 4399, category: 'Sunglasses' as any, gender: 'Women' as any, shape: 'Round' as any,    color: 'Tortoise',    size: 'Medium' as any, frameWidth: 134, images: ['https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=500&auto=format&fit=crop'], isTryOnAvailable: true, isWishlisted: false },

  // Kids Eyeglasses
  { id: 'ke-0', name: 'Specsmaker Kids Joy',    price: 799,  originalPrice: 1599, category: 'Eyeglasses' as any, gender: 'Kids' as any, shape: 'Round' as any,     color: 'Blue',       size: 'Small' as any, frameWidth: 118, images: ['https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=500&auto=format&fit=crop'], isTryOnAvailable: false, isWishlisted: false },
  { id: 'ke-1', name: 'Specsmaker Kids Star',   price: 899,  originalPrice: 1799, category: 'Eyeglasses' as any, gender: 'Kids' as any, shape: 'Rectangle' as any, color: 'Red',        size: 'Small' as any, frameWidth: 120, images: ['https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=500&auto=format&fit=crop'], isTryOnAvailable: false, isWishlisted: false },
];

const applyFilters = (
  products: Product[],
  category: string, gender: string, shape: string, offer: string,
  localGender: string, localShape: string, maxPrice: string, search: string
): Product[] => {
  let r = [...products];

  // URL params filters
  if (search) {
    const s = search.toLowerCase();
    r = r.filter(p =>
      p.name.toLowerCase().includes(s) ||
      p.category.toLowerCase().includes(s) ||
      p.shape.toLowerCase().includes(s) ||
      p.color.toLowerCase().includes(s) ||
      (p.gender as string).toLowerCase().includes(s)
    );
  }
  if (category) r = r.filter(p => p.category === category);
  if (gender && gender !== 'All') r = r.filter(p => (p.gender as string) === gender);
  if (shape) r = r.filter(p => p.shape === shape);

  // Local filter-panel filters
  if (localGender !== 'All') r = r.filter(p => (p.gender as string) === localGender);
  if (localShape !== 'All') r = r.filter(p => p.shape === localShape);
  if (maxPrice && !isNaN(Number(maxPrice))) r = r.filter(p => p.price <= Number(maxPrice));

  return r;
};

type SortOption = 'default' | 'price_asc' | 'price_desc' | 'discount';

export default function ProductListingScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { itemCount, addToCart } = useCart();

  // Stable string values from params (avoids object reference change loop)
  const paramCategory = (params.category as string) || '';
  const paramGender   = (params.gender   as string) || '';
  const paramShape    = (params.shape    as string) || '';
  const paramSearch   = (params.search   as string) || '';
  const paramOffer    = (params.offer    as string) || '';
  const is1Plus1 = paramOffer === '1plus1';

  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());
  const [sortOption, setSortOption] = useState<SortOption>('default');
  const [showSortModal, setShowSortModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [localGender, setLocalGender] = useState('All');
  const [localShape, setLocalShape] = useState('All');
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedForOffer, setSelectedForOffer] = useState<Product[]>([]);

  // Only re-run when these primitive values change (no object reference issue)
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      let result = applyFilters(ALL_PRODUCTS, paramCategory, paramGender, paramShape, paramOffer, localGender, localShape, maxPrice, paramSearch);

      if (sortOption === 'price_asc')  result = result.sort((a, b) => a.price - b.price);
      if (sortOption === 'price_desc') result = result.sort((a, b) => b.price - a.price);
      if (sortOption === 'discount')   result = result.sort((a, b) => {
        const dA = a.originalPrice ? (a.originalPrice - a.price) / a.originalPrice : 0;
        const dB = b.originalPrice ? (b.originalPrice - b.price) / b.originalPrice : 0;
        return dB - dA;
      });

      setProducts(result);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [paramCategory, paramGender, paramShape, paramOffer, paramSearch, sortOption, localGender, localShape, maxPrice]);

  const toggleWishlist = (id: string) => {
    setWishlist(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handle1Plus1Select = (item: Product) => {
    if (selectedForOffer.find(p => p.id === item.id)) {
      setSelectedForOffer(prev => prev.filter(p => p.id !== item.id));
    } else if (selectedForOffer.length < 2) {
      setSelectedForOffer(prev => [...prev, item]);
    }
  };

  const getOfferPrice = () => {
    if (selectedForOffer.length === 0) return 0;
    if (selectedForOffer.length === 1) return selectedForOffer[0].price;
    return Math.max(...selectedForOffer.map(p => p.price));
  };

  const handle1Plus1Checkout = () => {
    selectedForOffer.forEach(p => addToCart(p, undefined));
    router.push('/cart');
  };

  const getTitle = () => {
    if (is1Plus1) return '1+1 Offer — Pick 2 Frames';
    if (paramSearch) return `"${paramSearch}"`;
    if (paramGender && paramGender !== 'All') return `${paramGender}'s ${paramCategory || 'Collection'}`;
    return paramCategory || paramShape || 'Specsmaker Collection';
  };

  const renderProduct = ({ item }: { item: Product }) => {
    const isWishlisted = wishlist.has(item.id);
    const isSelected = !!selectedForOffer.find(p => p.id === item.id);
    const pct = item.originalPrice ? Math.round((1 - item.price / item.originalPrice) * 100) : 0;

    return (
      <TouchableOpacity
        style={[styles.card, isSelected && styles.cardSelected]}
        onPress={() => {
          if (is1Plus1) {
            handle1Plus1Select(item);
          } else {
            router.push({ pathname: '/product-details', params: { id: item.id, image: item.images[0], name: item.name } });
          }
        }}
        activeOpacity={0.85}
      >
        <View style={styles.imageContainer}>
          <TouchableOpacity style={styles.wishlistIcon} onPress={() => toggleWishlist(item.id)}>
            <Ionicons name={isWishlisted ? 'heart' : 'heart-outline'} size={20} color={isWishlisted ? Colors.danger : '#aaa'} />
          </TouchableOpacity>
          {pct > 0 && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountBadgeText}>{pct}% OFF</Text>
            </View>
          )}
          <Image source={{ uri: item.images[0] }} style={styles.productImage} resizeMode="cover" />
          {is1Plus1 && isSelected && (
            <View style={styles.selectedOverlay}>
              <Ionicons name="checkmark-circle" size={36} color={Colors.secondary} />
              <Text style={styles.selectedText}>Selected</Text>
            </View>
          )}
          {!is1Plus1 && item.isTryOnAvailable && (
            <TouchableOpacity
              style={styles.tryOnBadge}
              onPress={() => router.push({ pathname: '/virtual-try-on', params: { id: item.id, image: item.images[0] } })}
            >
              <Ionicons name="glasses-outline" size={11} color="#fff" style={{ marginRight: 3 }} />
              <Text style={styles.tryOnText}>Try On</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.detailsContainer}>
          <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
          <Text style={styles.productSub}>{item.color} · {item.shape}</Text>
          <View style={styles.priceRow}>
            <Text style={styles.price}>₹{item.price}</Text>
            {item.originalPrice && <Text style={styles.originalPrice}>₹{item.originalPrice}</Text>}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {getTitle()} ({products.length})
        </Text>
        <TouchableOpacity style={styles.cartBtn} onPress={() => router.push('/cart')}>
          <Ionicons name="cart-outline" size={26} color={Colors.text} />
          {itemCount > 0 && <View style={styles.badge}><Text style={styles.badgeText}>{itemCount}</Text></View>}
        </TouchableOpacity>
      </View>

      {/* 1+1 Offer info strip */}
      {is1Plus1 && (
        <View style={styles.offerStrip}>
          <Ionicons name="pricetag" size={16} color={Colors.secondary} />
          <Text style={styles.offerStripText}>
            Select up to 2 frames · The cheaper one is FREE!
          </Text>
        </View>
      )}

      {/* Sort / Filter */}
      <View style={styles.filterRow}>
        <TouchableOpacity style={styles.filterBtn} onPress={() => setShowSortModal(true)}>
          <Ionicons name="swap-vertical" size={18} color={Colors.text} />
          <Text style={styles.filterText}>Sort</Text>
          {sortOption !== 'default' && <View style={styles.activeDot} />}
        </TouchableOpacity>
        <View style={styles.divider} />
        <TouchableOpacity style={styles.filterBtn} onPress={() => setShowFilterModal(true)}>
          <Ionicons name="options-outline" size={18} color={Colors.text} />
          <Text style={styles.filterText}>Filter</Text>
          {(localGender !== 'All' || localShape !== 'All' || maxPrice !== '') && <View style={styles.activeDot} />}
        </TouchableOpacity>
      </View>

      {/* List */}
      {loading ? (
        <Loader />
      ) : products.length === 0 ? (
        <View style={styles.emptyBox}>
          <Ionicons name="search-outline" size={60} color={Colors.textLight} />
          <Text style={styles.emptyText}>No frames found.</Text>
          <TouchableOpacity onPress={() => { setLocalGender('All'); setLocalShape('All'); setMaxPrice(''); }}>
            <Text style={{ color: Colors.primary, marginTop: 10, fontWeight: 'bold' }}>Clear Filters</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={item => item.id}
          renderItem={renderProduct}
          numColumns={2}
          contentContainerStyle={[styles.listPad, is1Plus1 && selectedForOffer.length > 0 && { paddingBottom: 110 }]}
        />
      )}

      {/* 1+1 Bottom bar */}
      {is1Plus1 && selectedForOffer.length > 0 && (
        <View style={styles.offerBar}>
          <View>
            <Text style={styles.offerBarTitle}>{selectedForOffer.length}/2 frame{selectedForOffer.length > 1 ? 's' : ''} selected</Text>
            <Text style={styles.offerBarPrice}>You pay: ₹{getOfferPrice()}</Text>
            {selectedForOffer.length === 1
              ? <Text style={styles.offerBarHint}>Pick 1 more to get it FREE</Text>
              : <Text style={styles.offerBarFree}>🎉 1 frame is FREE!</Text>
            }
          </View>
          <TouchableOpacity style={styles.offerCheckout} onPress={handle1Plus1Checkout}>
            <Text style={styles.offerCheckoutText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Sort Modal */}
      <Modal visible={showSortModal} transparent animationType="slide" onRequestClose={() => setShowSortModal(false)}>
        <TouchableOpacity style={styles.backdrop} onPress={() => setShowSortModal(false)} />
        <View style={styles.sheet}>
          <Text style={styles.sheetTitle}>Sort By</Text>
          {([
            { key: 'default',    label: 'Relevance' },
            { key: 'price_asc',  label: 'Price: Low to High' },
            { key: 'price_desc', label: 'Price: High to Low' },
            { key: 'discount',   label: 'Best Discount' },
          ] as { key: SortOption; label: string }[]).map(o => (
            <TouchableOpacity key={o.key} style={styles.sheetRow} onPress={() => { setSortOption(o.key); setShowSortModal(false); }}>
              <Text style={[styles.sheetRowText, sortOption === o.key && styles.sheetRowActive]}>{o.label}</Text>
              {sortOption === o.key && <Ionicons name="checkmark" size={20} color={Colors.primary} />}
            </TouchableOpacity>
          ))}
        </View>
      </Modal>

      {/* Filter Modal */}
      <Modal visible={showFilterModal} transparent animationType="slide" onRequestClose={() => setShowFilterModal(false)}>
        <TouchableOpacity style={styles.backdrop} onPress={() => setShowFilterModal(false)} />
        <View style={styles.sheet}>
          <Text style={styles.sheetTitle}>Filter</Text>

          <Text style={styles.filterLabel}>Gender</Text>
          <View style={styles.chipRow}>
            {['All', 'Men', 'Women', 'Kids'].map(g => (
              <TouchableOpacity key={g} style={[styles.chip, localGender === g && styles.chipActive]} onPress={() => setLocalGender(g)}>
                <Text style={[styles.chipText, localGender === g && styles.chipTextActive]}>{g}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.filterLabel}>Shape</Text>
          <View style={styles.chipRow}>
            {['All', 'Rectangle', 'Round', 'Cat-Eye', 'Aviator', 'Square', 'Wayfarer'].map(s => (
              <TouchableOpacity key={s} style={[styles.chip, localShape === s && styles.chipActive]} onPress={() => setLocalShape(s)}>
                <Text style={[styles.chipText, localShape === s && styles.chipTextActive]}>{s}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.filterLabel}>Max Price (₹)</Text>
          <TextInput
            style={styles.priceInput}
            placeholder="e.g. 2000"
            value={maxPrice}
            onChangeText={setMaxPrice}
            keyboardType="numeric"
            placeholderTextColor={Colors.textLight}
          />

          <View style={styles.filterActions}>
            <TouchableOpacity style={styles.clearBtn} onPress={() => { setLocalGender('All'); setLocalShape('All'); setMaxPrice(''); }}>
              <Text style={styles.clearBtnText}>Clear</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.applyBtn} onPress={() => setShowFilterModal(false)}>
              <Text style={styles.applyBtnText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 15, paddingVertical: 12,
    backgroundColor: Colors.cardBackground, borderBottomWidth: 1, borderBottomColor: Colors.border,
  },
  backBtn: { padding: 5 },
  headerTitle: { flex: 1, fontSize: 16, fontWeight: 'bold', color: Colors.text, marginHorizontal: 10 },
  cartBtn: { position: 'relative', padding: 5 },
  badge: { position: 'absolute', top: 0, right: 0, backgroundColor: Colors.sale, borderRadius: 9, width: 18, height: 18, justifyContent: 'center', alignItems: 'center' },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: 'bold' },
  offerStrip: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.primary, paddingHorizontal: 15, paddingVertical: 9 },
  offerStripText: { color: '#fff', marginLeft: 8, fontSize: 13, fontWeight: '600' },
  filterRow: { flexDirection: 'row', backgroundColor: Colors.cardBackground, borderBottomWidth: 1, borderBottomColor: Colors.border, paddingVertical: 10 },
  filterBtn: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  filterText: { marginLeft: 5, fontSize: 15, color: Colors.text, fontWeight: '500' },
  activeDot: { width: 7, height: 7, borderRadius: 3.5, backgroundColor: Colors.sale, marginLeft: 5 },
  divider: { width: 1, backgroundColor: Colors.border },
  listPad: { padding: 8, paddingBottom: 30 },
  card: { flex: 1, margin: 6, backgroundColor: Colors.cardBackground, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: Colors.border },
  cardSelected: { borderColor: Colors.secondary, borderWidth: 2.5 },
  imageContainer: { height: 170, backgroundColor: '#f0f0f0', position: 'relative' },
  productImage: { width: '100%', height: '100%' },
  wishlistIcon: { position: 'absolute', top: 6, right: 6, zIndex: 10, padding: 5, backgroundColor: 'rgba(255,255,255,0.8)', borderRadius: 20 },
  discountBadge: { position: 'absolute', top: 6, left: 6, zIndex: 10, backgroundColor: Colors.sale, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 6 },
  discountBadgeText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  selectedOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(61,224,197,0.3)', justifyContent: 'center', alignItems: 'center' },
  selectedText: { color: Colors.primary, fontWeight: 'bold', fontSize: 13, marginTop: 4 },
  tryOnBadge: { position: 'absolute', bottom: 8, left: 8, backgroundColor: 'rgba(0,0,0,0.65)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, flexDirection: 'row', alignItems: 'center' },
  tryOnText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  detailsContainer: { padding: 10 },
  productName: { fontSize: 13, fontWeight: 'bold', color: Colors.text, marginBottom: 3 },
  productSub: { fontSize: 11, color: Colors.textLight, marginBottom: 6 },
  priceRow: { flexDirection: 'row', alignItems: 'center' },
  price: { fontSize: 15, fontWeight: 'bold', color: Colors.primary, marginRight: 6 },
  originalPrice: { fontSize: 11, color: Colors.textLight, textDecorationLine: 'line-through' },
  emptyBox: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  emptyText: { marginTop: 10, fontSize: 16, color: Colors.textLight, textAlign: 'center' },
  // Offer bar
  offerBar: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: Colors.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, paddingBottom: 24 },
  offerBarTitle: { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginBottom: 2 },
  offerBarPrice: { color: Colors.secondary, fontWeight: 'bold', fontSize: 20 },
  offerBarHint: { color: 'rgba(255,255,255,0.7)', fontSize: 11, marginTop: 2 },
  offerBarFree: { color: '#fff', fontWeight: 'bold', fontSize: 12, marginTop: 2 },
  offerCheckout: { backgroundColor: Colors.secondary, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 10 },
  offerCheckoutText: { color: Colors.primary, fontWeight: 'bold', fontSize: 15 },
  // Modals
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, paddingBottom: 40 },
  sheetTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.text, marginBottom: 20 },
  sheetRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: Colors.border },
  sheetRowText: { fontSize: 16, color: Colors.text },
  sheetRowActive: { color: Colors.primary, fontWeight: 'bold' },
  filterLabel: { fontSize: 14, fontWeight: 'bold', color: Colors.text, marginBottom: 10, marginTop: 15 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1, borderColor: Colors.border, backgroundColor: '#f5f5f5' },
  chipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  chipText: { fontSize: 13, color: Colors.text },
  chipTextActive: { color: '#fff', fontWeight: 'bold' },
  priceInput: { borderWidth: 1, borderColor: Colors.border, borderRadius: 8, paddingHorizontal: 14, paddingVertical: 10, fontSize: 15, color: Colors.text, marginTop: 5 },
  filterActions: { flexDirection: 'row', gap: 12, marginTop: 25 },
  clearBtn: { flex: 1, paddingVertical: 13, borderRadius: 8, borderWidth: 1, borderColor: Colors.primary, alignItems: 'center' },
  clearBtnText: { color: Colors.primary, fontWeight: 'bold', fontSize: 15 },
  applyBtn: { flex: 1, paddingVertical: 13, borderRadius: 8, backgroundColor: Colors.primary, alignItems: 'center' },
  applyBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
});
