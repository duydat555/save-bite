import { DefaultTheme, ThemeProvider } from 'expo-router';
import { NativeTabs } from 'expo-router/native-tabs';

import { colors, fontFamily } from '@/design-system/tokens';

// Native system tab bar (UITabBarController): on iOS 26 it is drawn by the OS as real Liquid Glass — floating,
// morphing selection, adapts to the content behind it and to accessibility settings. A JS view cannot do that.
// Labels are localized; symbols are SF Symbols (same as the old custom bar). Scenes use the system transition.
// iOS 26 ignores backgroundColor/blurEffect on the bar by design (the OS derives the glass from the content).

// Without this the default theme is white and flashes between tab switches (Expo docs: native tabs → iOS 26 flashes).
const theme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: colors.canvas } };
const content = { backgroundColor: colors.canvas };

export default function TabsLayout() {
  return (
    <ThemeProvider value={theme}>
      <NativeTabs
        tintColor={colors.brand900}
        labelStyle={{
          default: { fontFamily: fontFamily.medium },
          selected: { fontFamily: fontFamily.bold },
        }}
      >
        <NativeTabs.Trigger name="(home)" contentStyle={content}>
          <NativeTabs.Trigger.Label>Khám phá</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={{ default: 'house', selected: 'house.fill' }} md="home" />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="orders" contentStyle={content}>
          <NativeTabs.Trigger.Label>Đơn của tôi</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf={{ default: 'doc', selected: 'doc.fill' }}
            md="receipt_long"
          />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="pantry" contentStyle={content}>
          <NativeTabs.Trigger.Label>Tủ thực phẩm</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf={{ default: 'shippingbox', selected: 'shippingbox.fill' }}
            md="inventory_2"
          />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="account" contentStyle={content}>
          <NativeTabs.Trigger.Label>Tài khoản</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf={{ default: 'person', selected: 'person.fill' }}
            md="person"
          />
        </NativeTabs.Trigger>
      </NativeTabs>
    </ThemeProvider>
  );
}
