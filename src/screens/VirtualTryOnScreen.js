import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { Camera, CameraType } from 'expo-camera';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

const TRYON_FRAMES = [
  { id: '1', name: 'Aviator Gold', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=400', transparentPng: 'https://pngimg.com/d/glasses_PNG54320.png' },
  { id: '2', name: 'Retro Square', image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&q=80&w=400', transparentPng: 'https://pngimg.com/d/glasses_PNG54261.png' },
  { id: '3', name: 'Round Classic', image: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&q=80&w=400', transparentPng: 'https://pngimg.com/d/glasses_PNG54261.png' },
];

export default function VirtualTryOnScreen({ navigation }) {
  const [hasPermission, setHasPermission] = useState(null);
  const [activeFrame, setActiveFrame] = useState(TRYON_FRAMES[0]);

  useEffect(() => {
    (async () => {
      // Dummy permission request for the mockup
      // const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(true);
    })();
  }, []);

  const renderTopControls = () => (
    <View style={styles.topControls}>
      <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color={COLORS.white} />
      </TouchableOpacity>
      <View style={styles.topRightControls}>
        <TouchableOpacity style={styles.iconBtn}>
          <Ionicons name="camera-reverse-outline" size={24} color={COLORS.white} />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.iconBtn, { marginLeft: 16 }]}>
          <Ionicons name="image-outline" size={24} color={COLORS.white} />
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderOverlays = () => (
    <View style={styles.faceOverlay}>
      <View style={styles.frameContainer}>
        {/* Mocking the AR placement */}
        <Image 
          source={{ uri: activeFrame.transparentPng }} 
          style={styles.virtualFrame} 
          resizeMode="contain"
          tintColor={COLORS.primary} // tinting dummy PNGs to look like frames
        />
      </View>
      <View style={styles.guidelineBox} />
      <Text style={styles.guidelineText}>Align your face within the frame</Text>
    </View>
  );

  const renderBottomPanel = () => (
    <BlurView intensity={80} tint="dark" style={styles.bottomSheet}>
      <Text style={styles.sheetTitle}>Virtual Try-On</Text>
      
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.carouselContent}>
        {TRYON_FRAMES.map(frame => (
          <TouchableOpacity 
            key={frame.id} 
            style={[styles.thumbnailWrap, activeFrame.id === frame.id && styles.thumbnailWrapActive]}
            onPress={() => setActiveFrame(frame)}
          >
            <Image source={{ uri: frame.image }} style={styles.thumbnailImg} />
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.secondaryBtn}>
          <Text style={styles.secondaryBtnText}>Try More Frames</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.primaryBtn} onPress={() => navigation.navigate('Cart')}>
          <Text style={styles.primaryBtnText}>Select This Frame</Text>
          <Ionicons name="checkmark-circle" size={18} color={COLORS.white} style={{marginLeft: 6}} />
        </TouchableOpacity>
      </View>
    </BlurView>
  );

  if (hasPermission === null) return <View style={styles.container} />;
  
  return (
    <View style={styles.container}>
      {/* Background is dummy Camera view if permissions fail, or a real camera */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: '#111' }]} />
      {hasPermission && (
         <View style={StyleSheet.absoluteFill}>
            {/* Placeholder for real camera */}
            <Image source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800' }} style={StyleSheet.absoluteFill} />
         </View>
      )}

      {renderTopControls()}
      {renderOverlays()}
      {renderBottomPanel()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  topControls: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  topRightControls: {
    flexDirection: 'row',
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    backdropFilter: 'blur(10px)',
  },
  faceOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  frameContainer: {
    position: 'absolute',
    top: '40%', // Approximate eye level
    width: '60%',
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  virtualFrame: {
    width: '100%',
    height: '100%',
    opacity: 0.9,
  },
  guidelineBox: {
    width: 280,
    height: 380,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
    borderStyle: 'dashed',
    borderRadius: 140,
    marginBottom: 60,
  },
  guidelineText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: 24,
    paddingBottom: 40,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    overflow: 'hidden',
  },
  sheetTitle: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: 'bold',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  carouselContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  thumbnailWrap: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 16,
    borderWidth: 3,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  thumbnailWrapActive: {
    borderColor: COLORS.secondary,
  },
  thumbnailImg: {
    width: '100%',
    height: '100%',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginTop: 10,
  },
  secondaryBtn: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  secondaryBtnText: {
    color: COLORS.white,
    fontWeight: '600',
    fontSize: 14,
  },
  primaryBtn: {
    flex: 1.5,
    flexDirection: 'row',
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryBtnText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 15,
  }
});
