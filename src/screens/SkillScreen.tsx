import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import StarRating from '../components/StarRating';

export default function SkillScreen() {
  return (
    <View style={styles.container}>
      <Image source={require('../assets/profile.jpg')} style={styles.image} />
      <Text style={styles.title}>Minhas Habilidades</Text>
      <StarRating label="CSS" rating={5} />
      <StarRating label="HTML" rating={5} />
      <StarRating label="React" rating={4} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  image: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
});
