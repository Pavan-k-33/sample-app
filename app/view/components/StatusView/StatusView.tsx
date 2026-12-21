import React from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';

// Theme
import { colors } from '@theme';
import styles from './styles';

type Props = {
  loading?: boolean;
  message?: string;
  onRetry?: () => void;
};

const StatusView = ({ loading, message, onRetry }: Props) => (
  <View style={styles.container}>
    {loading ? (
      <ActivityIndicator size="large" color={colors.primary} accessibilityLabel="Loading" />
    ) : (
      <>
        {message ? <Text style={styles.message}>{message}</Text> : null}
        {onRetry ? (
          <Pressable style={styles.button} onPress={onRetry}>
            <Text style={styles.buttonText}>TRY AGAIN</Text>
          </Pressable>
        ) : null}
      </>
    )}
  </View>
);

export default StatusView;
