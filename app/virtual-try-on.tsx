import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';

const { width, height } = Dimensions.get('window');

// Realistic face models with glasses for simulated AR
const modelWithGlasses = [
  {
    id: 'model1',
    gender: 'Men',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop',
    label: 'Classic Look',
  },
  {
    id: 'model2',
    gender: 'Men',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop',
    label: 'Modern Style',
  },
  {
    id: 'model3',
    gender: 'Women',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=600&auto=format&fit=crop',
    label: 'Elegant Look',
  },
  {
    id: 'model4',
    gender: 'Women',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=600&auto=format&fit=crop',
    label: 'Casual Style',
  },
  {
    id: 'model5',
    gender: 'Men',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=600&auto=format&fit=crop',
    label: 'Urban Look',
  },
];

const colorOptions = [
  { name: 'Matte Black', hex: '#222222' },
  { name: 'Gunmetal', hex: '#556677' },
  { name: 'Navy Blue', hex: '#142850' },
  { name: 'Tortoise', hex: '#8B4513' },
  { name: 'Rose Gold', hex: '#B76E79' },
];

export default function VirtualTryOnScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [activeModel, setActiveModel] = useState(modelWithGlasses[0]);
  const [activeColor, setActiveColor] = useState(colorOptions[0]);
  const [genderFilter, setGenderFilter] = useState<'All' | 'Men' | 'Women'>('All');

  const frameImage = params.image as string || 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?q=80&w=400&auto=format&fit=crop';

  const filteredModels = genderFilter === 'All' 
    ? modelWithGlasses 
    : modelWithGlasses.filter(m => m.gender === genderFilter);

  return (
    <View style={styles.container}>
      {/* Main Try-On Display */}
      <View style={styles.displayArea}>
        <Image 
          source={{ uri: activeModel.image }} 
          style={styles.modelImage}
          resizeMode="cover"
        />
        
        {/* Overlay with color tint to simulate different frame colors */}
        <View style={[styles.colorTintOverlay, { backgroundColor: activeColor.hex + '20' }]} />

        {/* Frame overlay icon */}
        <View style={styles.glassesOverlay}>
          <Image 
            source={{ uri: frameImage }} 
            style={styles.glassesImage} 
            resizeMode="contain"
          />
        </View>

        {/* Top Bar */}
        <SafeAreaView style={styles.topBar} edges={['top']}>
          <TouchableOpacity onPress={() => router.back()} style={styles.iconButton}>
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>
          <View style={styles.titleContainer}>
            <Ionicons name="glasses-outline" size={18} color={Colors.secondary} />
            <Text style={styles.headerTitle}>Specsmaker Try-On</Text>
          </View>
          <TouchableOpacity 
            style={styles.iconButton}
            onPress={() => router.push({ 
              pathname: '/lens-selection', 
              params: { productId: params.id as string || 'prod-default', price: 1500, name: 'Specsmaker Frame' } 
            })}
          >
            <Ionicons name="cart-outline" size={22} color="#fff" />
          </TouchableOpacity>
        </SafeAreaView>

        {/* Model label */}
        <View style={styles.modelLabelBadge}>
          <Text style={styles.modelLabelText}>{activeModel.label} • {activeModel.gender}</Text>
        </View>
      </View>

      {/* Bottom Controls */}
      <View style={styles.bottomControls}>
        {/* Gender Filter */}
        <View style={styles.genderFilter}>
          {(['All', 'Men', 'Women'] as const).map(g => (
            <TouchableOpacity 
              key={g} 
              style={[styles.genderChip, genderFilter === g && styles.genderChipActive]}
              onPress={() => {
                setGenderFilter(g);
                const filtered = g === 'All' ? modelWithGlasses : modelWithGlasses.filter(m => m.gender === g);
                if (filtered.length > 0) setActiveModel(filtered[0]);
              }}
            >
              <Text style={[styles.genderChipText, genderFilter === g && styles.genderChipTextActive]}>{g}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Model Selector */}
        <Text style={styles.sectionLabel}>Choose Model</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.modelScroll}>
          {filteredModels.map(model => (
            <TouchableOpacity 
              key={model.id} 
              onPress={() => setActiveModel(model)}
              style={[styles.modelThumb, activeModel.id === model.id && styles.modelThumbActive]}
            >
              <Image source={{ uri: model.image }} style={styles.thumbImage} />
              {activeModel.id === model.id && (
                <View style={styles.thumbSelectedBadge}>
                  <Ionicons name="checkmark" size={12} color="#fff" />
                </View>
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Color Selector */}
        <Text style={styles.sectionLabel}>Frame Color: <Text style={{ color: Colors.primary, fontWeight: 'bold' }}>{activeColor.name}</Text></Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.colorScroll}>
          {colorOptions.map(color => (
            <TouchableOpacity 
              key={color.name}
              onPress={() => setActiveColor(color)}
              style={[styles.colorCircleWrapper, activeColor.name === color.name && styles.colorCircleActive]}
            >
              <View style={[styles.colorCircle, { backgroundColor: color.hex }]} />
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* CTA */}
        <TouchableOpacity 
          style={styles.selectLensBtn}
          onPress={() => router.push({ 
            pathname: '/lens-selection', 
            params: { productId: params.id as string || 'prod-default', price: 1500, name: 'Specsmaker Frame' } 
          })}
        >
          <Ionicons name="checkmark-circle-outline" size={20} color={Colors.primary} style={{ marginRight: 8 }} />
          <Text style={styles.selectLensBtnText}>I Like It — Select Lenses</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  displayArea: { 
    flex: 1, 
    position: 'relative',
    minHeight: height * 0.5,
  },
  modelImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  colorTintOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  glassesOverlay: {
    position: 'absolute',
    top: '38%',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  glassesImage: {
    width: 180,
    height: 70,
    opacity: 0.85,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingTop: 10,
  },
  iconButton: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  headerTitle: { 
    color: '#fff', fontSize: 15, fontWeight: 'bold', marginLeft: 6,
  },
  modelLabelBadge: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  modelLabelText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  // Bottom
  bottomControls: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    paddingBottom: 30,
  },
  genderFilter: { 
    flexDirection: 'row', 
    marginBottom: 15,
    gap: 10,
  },
  genderChip: { 
    paddingHorizontal: 16, paddingVertical: 7, borderRadius: 20,
    borderWidth: 1, borderColor: Colors.border,
  },
  genderChipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  genderChipText: { fontSize: 13, color: Colors.text },
  genderChipTextActive: { color: '#fff', fontWeight: 'bold' },
  sectionLabel: { fontSize: 13, color: Colors.textLight, marginBottom: 10, fontWeight: '600' },
  modelScroll: { marginBottom: 15 },
  modelThumb: { 
    width: 60, height: 75, borderRadius: 10, overflow: 'hidden',
    marginRight: 10, borderWidth: 2, borderColor: 'transparent',
    position: 'relative',
  },
  modelThumbActive: { borderColor: Colors.secondary },
  thumbImage: { width: '100%', height: '100%' },
  thumbSelectedBadge: {
    position: 'absolute', top: 3, right: 3,
    backgroundColor: Colors.secondary, borderRadius: 8,
    width: 16, height: 16, justifyContent: 'center', alignItems: 'center',
  },
  colorScroll: { marginBottom: 18 },
  colorCircleWrapper: { 
    marginRight: 12, padding: 3, borderRadius: 20, borderWidth: 2, borderColor: 'transparent'
  },
  colorCircleActive: { borderColor: Colors.primary },
  colorCircle: { width: 32, height: 32, borderRadius: 16, borderWidth: 1, borderColor: '#ddd' },
  selectLensBtn: {
    backgroundColor: Colors.secondary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
  },
  selectLensBtnText: { color: Colors.primary, fontWeight: 'bold', fontSize: 16 },
});
