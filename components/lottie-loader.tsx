import React, { useRef, useEffect } from 'react';
import { View, StyleSheet, ViewStyle, ActivityIndicator } from 'react-native';
import LottieView from 'lottie-react-native';

interface LottieLoaderProps {
  /**
   * Size of the loader (width and height)
   * @default 100
   */
  size?: number;
  
  /**
   * Custom style for the container
   */
  style?: ViewStyle;
  
  /**
   * Whether to show the loader
   * @default true
   */
  visible?: boolean;
  
  /**
   * Custom Lottie animation source (require('./animation.json') or JSON object)
   * If not provided, falls back to ActivityIndicator
   */
  source?: any;
  
  /**
   * Speed of the animation
   * @default 1
   */
  speed?: number;
  
  /**
   * Whether to loop the animation
   * @default true
   */
  loop?: boolean;
  
  /**
   * Whether to auto-play the animation
   * @default true
   */
  autoPlay?: boolean;
  
  /**
   * Use native ActivityIndicator instead of Lottie
   * Useful if Lottie fails to load
   * @default false
   */
  useNativeLoader?: boolean;
}

/**
 * Reusable Lottie Loader Component
 * 
 * Usage:
 * ```tsx
 * import { LottieLoader } from '@/components/lottie-loader';
 * 
 * // Basic usage (uses ActivityIndicator fallback)
 * <LottieLoader />
 * 
 * // Custom size
 * <LottieLoader size={150} />
 * 
 * // Conditional rendering
 * {isLoading && <LottieLoader />}
 * 
 * // With custom Lottie animation
 * <LottieLoader 
 *   source={require('./assets/loader.json')} 
 *   size={120} 
 * />
 * 
 * // Full-screen overlay
 * <LottieLoaderOverlay visible={isLoading} />
 * ```
 */
export function LottieLoader({
  size = 100,
  style,
  visible = true,
  source,
  speed = 1,
  loop = true,
  autoPlay = true,
  useNativeLoader = false,
}: LottieLoaderProps) {
  const animationRef = useRef<LottieView>(null);

  useEffect(() => {
    if (autoPlay && animationRef.current && source && !useNativeLoader) {
      animationRef.current.play();
    }
  }, [autoPlay, source, useNativeLoader]);

  if (!visible) {
    return null;
  }

  // If no source provided or useNativeLoader is true, use ActivityIndicator
  if (!source || useNativeLoader) {
    return (
      <View style={[styles.container, style]}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={[styles.container, style]}>
      <LottieView
        ref={animationRef}
        source={source}
        autoPlay={autoPlay}
        loop={loop}
        speed={speed}
        style={{
          width: size,
          height: size,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

/**
 * Full-screen loader overlay
 * Use this when you want to show a loader that covers the entire screen
 * 
 * Usage:
 * ```tsx
 * <LottieLoaderOverlay visible={isLoading} />
 * ```
 */
export function LottieLoaderOverlay({
  visible,
  backgroundColor = 'rgba(0, 0, 0, 0.5)',
  ...props
}: LottieLoaderProps & { 
  visible?: boolean;
  backgroundColor?: string;
}) {
  if (!visible) {
    return null;
  }

  return (
    <View style={[styles.overlay, { backgroundColor }]}>
      <LottieLoader {...props} />
    </View>
  );
}

const overlayStyles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  },
});

// Add overlay styles to the styles object
Object.assign(styles, overlayStyles);
