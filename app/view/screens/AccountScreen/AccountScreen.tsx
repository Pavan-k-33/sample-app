import React, { useCallback, useEffect } from 'react';
import { RefreshControl, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { MaterialIcons } from '@expo/vector-icons';

// Core
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { selectUser } from '@store/selectors';
import { fetchCurrentUser } from '@store/slices/userSlice';

// Components
import StatusView from '@view/components/StatusView';

// Types
import { CharacterStatus } from '@app-types/user';

// Theme
import { colors } from '@theme';
import styles from './styles';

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

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

const AccountScreen = () => {
  const dispatch = useAppDispatch();
  const { profile, status, error } = useAppSelector(selectUser);

  const loadUser = useCallback(() => {
    dispatch(fetchCurrentUser());
  }, [dispatch]);

  useEffect(() => {
    if (status === 'idle') loadUser();
  }, [status, loadUser]);

  if (!profile) {
    return (
      <SafeAreaView style={styles.centered} edges={['top']}>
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

        {/* pull to refresh failed, keep the old profile but tell the user */}
        {status === 'failed' && error ? (
          <Text style={styles.refreshError} accessibilityRole="alert">
            {error}
          </Text>
        ) : null}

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
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AccountScreen;
