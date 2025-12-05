
import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions, ViewStyle } from 'react-native';
import { 
  Canvas, 
  RoundedRect, 
  LinearGradient, 
  vec
} from "@shopify/react-native-skia";
import { 
  useSharedValue, 
  withRepeat, 
  withTiming, 
  useDerivedValue, 
  Easing,
  SharedValue
} from "react-native-reanimated";
import { useThemeStore } from '../theme/useThemeStore';

const { width } = Dimensions.get('window');

interface SkeletonProps {
  style?: ViewStyle;
}

interface ShimmerBlockProps {
  x: number;
  y: number;
  width: number;
  height: number;
  r?: number;
  sharedX: SharedValue<number>;
}

const ShimmerBlock = ({ x, y, width: w, height: h, r = 8, sharedX }: ShimmerBlockProps) => {
  const { colors } = useThemeStore();
  
  const baseColor = colors.surfaceHighlight;
  const highlightColor = colors.surface;
  
  const GRADIENT_WIDTH = 200; 

  const start = useDerivedValue(() => {
    const localX = sharedX.value - x;
    return vec(localX - GRADIENT_WIDTH, 0);
  });
  
  const end = useDerivedValue(() => {
    const localX = sharedX.value - x;
    return vec(localX + GRADIENT_WIDTH, 0);
  });

  return (
    <RoundedRect x={x} y={y} width={w} height={h} r={r} color={baseColor}>
      <LinearGradient
        start={start}
        end={end}
        colors={[baseColor, highlightColor, baseColor]}
        positions={[0, 0.5, 1]}
      />
    </RoundedRect>
  );
};

export const SkeletonLoader = ({ style }: SkeletonProps) => {
  const { colors } = useThemeStore();

  const HEADER_HEIGHT = 120;
  const TAB_HEIGHT = 40;
  const CARD_HEIGHT = 160;
  const TIMELINE_LEFT_WIDTH = 60;
  const PADDING = 24;

  const translateX = useSharedValue(-width);

  useEffect(() => {
    translateX.value = withRepeat(
      withTiming(width * 2, { 
        duration: 1500, 
        easing: Easing.linear 
      }), 
      -1
    );
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }, style]}>
      <Canvas style={{ flex: 1 }}>
        <ShimmerBlock x={PADDING} y={60} width={200} height={32} sharedX={translateX} />
        <ShimmerBlock x={PADDING} y={100} width={150} height={16} sharedX={translateX} />

        <ShimmerBlock x={PADDING} y={HEADER_HEIGHT + 20} width={80} height={TAB_HEIGHT} r={20} sharedX={translateX} />
        <ShimmerBlock x={PADDING + 90} y={HEADER_HEIGHT + 20} width={80} height={TAB_HEIGHT} r={20} sharedX={translateX} />
        <ShimmerBlock x={PADDING + 180} y={HEADER_HEIGHT + 20} width={80} height={TAB_HEIGHT} r={20} sharedX={translateX} />

        <ShimmerBlock x={PADDING} y={200} width={40} height={14} r={4} sharedX={translateX} />
        <ShimmerBlock x={PADDING + 20} y={225} width={2} height={130} sharedX={translateX} />
        
        <ShimmerBlock 
          x={TIMELINE_LEFT_WIDTH + 10} 
          y={200} 
          width={width - TIMELINE_LEFT_WIDTH - PADDING * 2} 
          height={CARD_HEIGHT} 
          r={16} 
          sharedX={translateX}
        />
        <ShimmerBlock x={TIMELINE_LEFT_WIDTH + 30} y={220} width={80} height={16} r={4} sharedX={translateX} />
        <ShimmerBlock x={TIMELINE_LEFT_WIDTH + 30} y={250} width={180} height={20} r={4} sharedX={translateX} />
        <ShimmerBlock x={TIMELINE_LEFT_WIDTH + 30} y={280} width={220} height={14} r={4} sharedX={translateX} />
        <ShimmerBlock x={TIMELINE_LEFT_WIDTH + 30} y={300} width={150} height={14} r={4} sharedX={translateX} />
        
        <ShimmerBlock x={PADDING} y={380} width={40} height={14} r={4} sharedX={translateX} />
        <ShimmerBlock x={PADDING + 20} y={405} width={2} height={130} sharedX={translateX} />

        <ShimmerBlock 
          x={TIMELINE_LEFT_WIDTH + 10} 
          y={380} 
          width={width - TIMELINE_LEFT_WIDTH - PADDING * 2} 
          height={CARD_HEIGHT} 
          r={16} 
          sharedX={translateX}
        />
        <ShimmerBlock x={TIMELINE_LEFT_WIDTH + 30} y={400} width={80} height={16} r={4} sharedX={translateX} />
        <ShimmerBlock x={TIMELINE_LEFT_WIDTH + 30} y={430} width={180} height={20} r={4} sharedX={translateX} />
        <ShimmerBlock x={TIMELINE_LEFT_WIDTH + 30} y={460} width={220} height={14} r={4} sharedX={translateX} />

      </Canvas>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position:'absolute',
    left:0,
    bottom:0,
    top:0,
    right:0,
    zIndex: 999,
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    alignItems: 'center',
    paddingBottom: 50,
  }
});
