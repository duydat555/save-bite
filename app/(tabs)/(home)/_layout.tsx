import { Stack } from 'expo-router';

import { colors } from '@/design-system/tokens';

// Khám phá tab stack: the home feed plus the discovery screens that keep the tab bar visible in Figma
// (map, category, nearby, saved, urgent). Pushing inside this stack leaves the native tab bar in place.
export default function HomeStack() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        animationDuration: 350,
        contentStyle: { backgroundColor: colors.canvas },
      }}
    />
  );
}
