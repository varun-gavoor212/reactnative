# Lottie Loader Component Usage Guide

## Installation

The `lottie-react-native` package is already installed. If you need to reinstall:

```bash
npm install lottie-react-native
```

## Basic Usage

### Simple Loader (uses ActivityIndicator)

```tsx
import { LottieLoader } from '@/components/lottie-loader';

function MyComponent() {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <View>
      {isLoading && <LottieLoader />}
    </View>
  );
}
```

### Custom Size

```tsx
<LottieLoader size={150} />
```

### With Custom Lottie Animation

1. Download a Lottie animation JSON file from [LottieFiles](https://lottiefiles.com/)
2. Place it in your `assets` folder
3. Use it:

```tsx
<LottieLoader 
  source={require('@/assets/loader.json')} 
  size={120} 
/>
```

### Full-Screen Overlay

Perfect for blocking user interaction during loading:

```tsx
import { LottieLoaderOverlay } from '@/components/lottie-loader';

function MyScreen() {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <View>
      {/* Your content */}
      <LottieLoaderOverlay visible={isLoading} />
    </View>
  );
}
```

### Custom Overlay Background

```tsx
<LottieLoaderOverlay 
  visible={isLoading} 
  backgroundColor="rgba(0, 0, 0, 0.7)"
/>
```

## Props

### LottieLoader Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `number` | `100` | Width and height of the loader |
| `style` | `ViewStyle` | `undefined` | Custom container style |
| `visible` | `boolean` | `true` | Whether to show the loader |
| `source` | `any` | `undefined` | Lottie animation source (JSON file) |
| `speed` | `number` | `1` | Animation speed multiplier |
| `loop` | `boolean` | `true` | Whether to loop the animation |
| `autoPlay` | `boolean` | `true` | Whether to auto-play the animation |
| `useNativeLoader` | `boolean` | `false` | Use ActivityIndicator instead |

### LottieLoaderOverlay Props

All `LottieLoader` props plus:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `backgroundColor` | `string` | `'rgba(0, 0, 0, 0.5)'` | Overlay background color |

## Examples

### In Login Screen

```tsx
import { LottieLoader } from '@/components/lottie-loader';

function LoginScreen() {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <View>
      {isLoading && <LottieLoader size={80} />}
      {/* Login form */}
    </View>
  );
}
```

### In API Calls

```tsx
import { LottieLoaderOverlay } from '@/components/lottie-loader';

function DataScreen() {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState(null);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/data');
      const result = await response.json();
      setData(result);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View>
      {/* Your content */}
      <LottieLoaderOverlay visible={isLoading} />
    </View>
  );
}
```

### With Custom Animation

```tsx
// assets/animations/spinner.json (download from LottieFiles)
<LottieLoader 
  source={require('@/assets/animations/spinner.json')}
  size={120}
  speed={1.5}
  loop={true}
/>
```

## Getting Lottie Animations

1. Visit [LottieFiles](https://lottiefiles.com/)
2. Search for "loading" or "spinner"
3. Download the JSON file
4. Place it in your `assets` folder
5. Use `require('@/assets/your-animation.json')`

## Tips

- **Performance**: Lottie animations are lightweight and performant
- **Fallback**: If no source is provided, it uses native ActivityIndicator
- **Overlay**: Use `LottieLoaderOverlay` for full-screen blocking loaders
- **Size**: Adjust size based on your UI needs (typically 80-150px)

