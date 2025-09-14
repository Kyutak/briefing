import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

type Props = {
  label: string;
  rating: number;
};

export default function StarRating({ label, rating }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}:</Text>
      {Array.from({ length: 5 }).map((_, index) => (
        <FontAwesome
          key={index}
          name={index < rating ? 'star' : 'star-o'}
          size={20}
          color="#FFD700"
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', marginVertical: 5 },
  label: { width: 60, fontWeight: 'bold' },
});
