import React, { useCallback, useEffect, useRef } from 'react';
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import {
  DefaultTheme,
  NavigationContainer,
  useNavigationContainerRef,
} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import {
  AboutScreen,
  CompareScreen,
  DetailsScreen,
  EligibilityScreen,
  GuideScreen,
  HelpScreen,
  HistoryScreen,
  HomeScreen,
  PrivacyScreen,
  ProfileScreen,
  SavedScreen,
  SchemesScreen,
  SettingsScreen,
} from '../screens';
import { useTranslation } from '../translations';
import { colors, typography } from '../theme';
import { ROUTES } from './routes';
import { SCHEMES } from '../data';
import { getReminderSchemeId } from '../services/notificationNavigation';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
    notification: colors.secondary,
  },
};

const TAB_ICONS = {
  [ROUTES.HOME]: { active: 'home', inactive: 'home-outline' },
  [ROUTES.SCHEMES]: { active: 'document-text', inactive: 'document-text-outline' },
  [ROUTES.ELIGIBILITY]: { active: 'checkmark-circle', inactive: 'checkmark-circle-outline' },
  [ROUTES.SAVED]: { active: 'bookmark', inactive: 'bookmark-outline' },
  [ROUTES.PROFILE]: { active: 'person', inactive: 'person-outline' },
};

function MainTabs() {
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: colors.surface,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
        },
        headerTitleStyle: {
          color: colors.text,
          fontSize: typography.sizes.lg,
          fontWeight: typography.weights.bold,
        },
        headerTintColor: colors.text,
        headerShadowVisible: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: {
          fontSize: typography.sizes.xs,
          fontWeight: typography.weights.medium,
        },
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: 1,
        },
        tabBarIcon: ({ focused, color, size }) => {
          const icons = TAB_ICONS[route.name] || { active: 'ellipse', inactive: 'ellipse-outline' };
          return <Ionicons name={focused ? icons.active : icons.inactive} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name={ROUTES.HOME} component={HomeScreen} options={{ title: t('tabs.home') }} />
      <Tab.Screen
        name={ROUTES.SCHEMES}
        component={SchemesScreen}
        options={{ title: t('tabs.schemes') }}
      />
      <Tab.Screen
        name={ROUTES.ELIGIBILITY}
        component={EligibilityScreen}
        options={{ title: t('tabs.eligibility') }}
      />
      <Tab.Screen
        name={ROUTES.SAVED}
        component={SavedScreen}
        options={{ title: t('tabs.saved') }}
      />
      <Tab.Screen
        name={ROUTES.PROFILE}
        component={ProfileScreen}
        options={{ title: t('tabs.profile') }}
      />
    </Tab.Navigator>
  );
}

export function AppNavigator() {
  const { t } = useTranslation();
  const navigationRef = useNavigationContainerRef();
  const pendingResponse = useRef(null);

  const handleNotificationResponse = useCallback(
    (response) => {
      if (!navigationRef.isReady()) {
        pendingResponse.current = response;
        return;
      }

      const schemeId = getReminderSchemeId(response, SCHEMES);
      if (schemeId) {
        const scheme = SCHEMES.find((item) => item.id === schemeId);
        navigationRef.navigate(ROUTES.GUIDE, {
          topic: 'apply',
          schemeId,
          scheme,
        });
      }
      Notifications.clearLastNotificationResponse();
    },
    [navigationRef]
  );

  useEffect(() => {
    if (Platform.OS === 'web') {
      return undefined;
    }

    const initialResponse = Notifications.getLastNotificationResponse();
    if (initialResponse) {
      handleNotificationResponse(initialResponse);
    }
    const subscription = Notifications.addNotificationResponseReceivedListener(
      handleNotificationResponse
    );
    return () => subscription.remove();
  }, [handleNotificationResponse]);

  return (
    <NavigationContainer
      ref={navigationRef}
      theme={navigationTheme}
      onReady={() => {
        if (pendingResponse.current) {
          const response = pendingResponse.current;
          pendingResponse.current = null;
          handleNotificationResponse(response);
        }
      }}
    >
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.surface },
          headerTitleStyle: {
            color: colors.text,
            fontSize: typography.sizes.lg,
            fontWeight: typography.weights.bold,
          },
          headerTintColor: colors.primary,
          headerShadowVisible: false,
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen
          name={ROUTES.MAIN_TABS}
          component={MainTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ROUTES.DETAILS}
          component={DetailsScreen}
          options={({ route }) => ({
            title: route?.params?.title || t('screens.details'),
          })}
        />
        <Stack.Screen
          name={ROUTES.COMPARE}
          component={CompareScreen}
          options={{ title: t('screens.compare') }}
        />
        <Stack.Screen
          name={ROUTES.GUIDE}
          component={GuideScreen}
          options={{ title: t('screens.guide') }}
        />
        <Stack.Screen
          name={ROUTES.HISTORY}
          component={HistoryScreen}
          options={{ title: t('screens.history') }}
        />
        <Stack.Screen
          name={ROUTES.SETTINGS}
          component={SettingsScreen}
          options={{ title: t('screens.settings') }}
        />
        <Stack.Screen
          name={ROUTES.HELP}
          component={HelpScreen}
          options={{ title: t('screens.help') }}
        />
        <Stack.Screen
          name={ROUTES.ABOUT}
          component={AboutScreen}
          options={{ title: t('screens.about') }}
        />
        <Stack.Screen
          name={ROUTES.PRIVACY}
          component={PrivacyScreen}
          options={{ title: t('screens.privacy') }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default AppNavigator;
