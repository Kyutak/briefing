import React from 'react';
import { View, Text, StyleSheet, Image, Linking } from 'react-native';
import IconButton from '../components/IconButton';

export default function MainScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Image source={require('../../assets/profile.jpg')} style={styles.image} />
      <Text style={styles.name}>Seu Nome</Text>
      <IconButton icon="logo-linkedin" label="LinkedIn" onPress={() => Linking.openURL('https://linkedin.com/in/seuuser')} />
      <IconButton icon="logo-github" label="GitHub" onPress={() => Linking.openURL('https://github.com/seuuser')} />
      <IconButton icon="mail" label="E-mail" onPress={() => Linking.openURL('mailto:voce@email.com')} />
      <IconButton icon="code" label="Habilidades" onPress={() => navigation.navigate('Skills')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  image: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  name: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
});
