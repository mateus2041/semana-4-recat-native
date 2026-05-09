import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useItemsStore } from '../stores/itemsStore';
import { useSavedStore } from '../stores/savedStore';
import { theme } from '../theme';

export default function DetailScreen() {
  const planet = useItemsStore((state) => state.selectedPlanet);
  const savedItems = useSavedStore((state) => state.savedItems);
  const addItem = useSavedStore((state) => state.addItem);
  const removeItem = useSavedStore((state) => state.removeItem);

  if (!planet) return null;

  const isSaved = savedItems.some((p) => p.id === planet.id);

  return (
    <View style={styles.container}>
      <Image source={{ uri: planet.image }} style={styles.image} />
      <Text style={styles.title}>{planet.name}</Text>
      <Text>{planet.description}</Text>
      <Text>Distancia al sol: {planet.distanceFromSun}</Text>
      <Text>Diámetro: {planet.diameter}</Text>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: isSaved ? theme.colors.danger : theme.colors.primary }]}
        onPress={() =>
          isSaved ? removeItem(planet.id) : addItem(planet)
        }
      >
        <Text style={styles.buttonText}>{isSaved ? 'Quitar' : 'Guardar'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  image: {
    width: '100%',
    height: 250,
    borderRadius: 12,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  button: {
    marginTop: 20,
    padding: 12,
    borderRadius: 10,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
  },
});