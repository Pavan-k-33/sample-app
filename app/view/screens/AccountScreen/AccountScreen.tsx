import React, { useCallback, useEffect } from 'react';
import { Alert, Image, Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';

// Core
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { selectCartCount, selectUser } from '@store/selectors';
import { fetchCurrentUser } from '@store/slices/userSlice';

// Components
import StatusView from '@view/components/StatusView';

// Utils
import { getAppInfo } from '@utils/appInfo';

// Types
import { AccountScreenProps } from '@navigation/types';
import { CharacterStatus } from '@app-types/user';

// Theme
import { colors } from '@theme';
import styles from './styles';

type Props = AccountScreenProps;

const STATUS_COLORS: Record<CharacterStatus, string> = {
  Alive: '#3BA55C',
  Dead: colors.danger,
  unknown: colors.textLight,
};

type IconName = React.ComponentProps<typeof MaterialIcons>['name'];

const InfoRow = ({ icon, label, value }: { icon: IconName; label: string; value: string }) => (
  <View style={styles.infoRow}>
    <MaterialIcons name={icon} size={20} color={colors.textLight} />
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={styles.infoValue} numberOfLines={1}>
      {value || '-'}
    </Text>
  </View>
);

const MenuRow = ({
  icon,
  label,
  badge,
  onPress,
}: {
  icon: IconName;
  label: string;
  badge?: number;
  onPress: () => void;
}) => (
  <Pressable style={styles.menuRow} onPress={onPress}>
    <MaterialIcons name={icon} size={20} color={colors.text} />
    <Text style={styles.menuLabel}>{label}</Text>
    {badge ? <Text style={styles.menuBadge}>{badge}</Text> : null}
    <MaterialIcons name="chevron-right" size={22} color={colors.textLight} />
  </Pressable>
);

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

const AccountScreen = ({ navigation }: Props) => {
  const dispatch = useAppDispatch();
  const { profile, status, error } = useAppSelector(selectUser);
  const cartCount = useAppSelector(selectCartCount);

  const loadUser = useCallback(() => {
    dispatch(fetchCurrentUser());
  }, [dispatch]);

  useEffect(() => {
    if (status === 'idle') loadUser();
  }, [status, loadUser]);

  const comingSoon = () => Alert.alert('Coming soon', 'This section is not available yet.');

  if (!profile) {
    return (
      <SafeAreaView style={styles.centered}>
        {status === 'failed' ? (
          <StatusView message={error ?? 'Could not load your account.'} onRetry={loadUser} />
        ) : (
          <StatusView loading />
        )}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={status === 'loading'} onRefresh={loadUser} />}
      >
        <Text style={styles.screenTitle}>MY ACCOUNT</Text>

        <View style={styles.profile}>
          <Image source={{ uri: profile.image }} style={styles.avatar} />
          <Text style={styles.name}>{profile.name}</Text>
          <View style={styles.statusRow}>
            <View style={[styles.statusDot, { backgroundColor: STATUS_COLORS[profile.status] }]} />
            <Text style={styles.statusText}>
              {profile.status} - {profile.species}
            </Text>
          </View>
          <Text style={styles.memberSince}>Member since {formatDate(profile.created)}</Text>
        </View>

        <Text style={styles.sectionTitle}>PERSONAL DETAILS</Text>
        <View style={styles.card}>
          <InfoRow icon="badge" label="Customer ID" value={`#${String(profile.id).padStart(6, '0')}`} />
          <InfoRow icon="person-outline" label="Gender" value={profile.gender} />
          <InfoRow
            icon="pets"
            label="Species"
            value={profile.type ? `${profile.species} (${profile.type})` : profile.species}
          />
          <InfoRow icon="public" label="Origin" value={profile.origin.name} />
          <InfoRow icon="place" label="Location" value={profile.location.name} />
        </View>

        <Text style={styles.sectionTitle}>SHOPPING</Text>
        <View style={styles.card}>
          <MenuRow
            icon="shopping-bag"
            label="My bag"
            badge={cartCount}
            onPress={() => navigation.navigate('Shop', { screen: 'Bag' })}
          />
          <MenuRow icon="receipt-long" label="Orders" onPress={comingSoon} />
          <MenuRow icon="favorite-border" label="Wishlist" onPress={comingSoon} />
          <MenuRow icon="settings" label="Settings" onPress={comingSoon} />
        </View>

        <Text style={styles.appInfo}>{getAppInfo()}</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AccountScreen;
