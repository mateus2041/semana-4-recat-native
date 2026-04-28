// ============================================================
// COMPONENT: ItemCard
// ============================================================
// Tarjeta reutilizable para mostrar una cuenta o producto bancario.
// Este componente se renderiza por cada item en HomeScreen.
// ============================================================

import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Item } from '../types';

interface ItemCardProps {
  item: Item;
  onPress: (item: Item) => void;
}

export function ItemCard({ item, onPress }: ItemCardProps): React.JSX.Element {
  return (
    <Pressable
      style={styles.card}
      onPress={() => onPress(item)}
    >
      <Image
        source={{ uri: item.imageUri }}
        style={styles.cardImage}
        resizeMode="cover"
      />

      <View style={styles.cardBody}>
        <Text style={styles.cardName}>{item.name}</Text>
        <Text style={styles.cardSubtitle}>{item.subtitle}</Text>

        {/* Información bancaria adicional */}
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Saldo disponible:</Text>
          <Text style={styles.infoValue}>${item.balance}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Tipo:</Text>
          <Text style={styles.infoValue}>{item.type}</Text>
        </View>

        <View style={styles.buttonContainer}>
          <Text style={styles.buttonText}>Ver detalles</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#161b22',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#30363d',
  },

  cardImage: {
    width: '100%',
    height: 160,
  },

  cardBody: {
    padding: 16,
    gap: 6,
  },

  cardName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },

  cardSubtitle: {
    fontSize: 14,
    color: '#8b949e',
    marginBottom: 8,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },

  infoLabel: {
    color: '#8b949e',
    fontSize: 14,
  },

  infoValue: {
    color: '#58a6ff',
    fontSize: 14,
    fontWeight: '600',
  },

  buttonContainer: {
    marginTop: 12,
    backgroundColor: '#238636',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },

  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14,
  },

  placeholder: {
    backgroundColor: '#161b22',
    borderRadius: 12,
    padding: 24,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#30363d',
    borderStyle: 'dashed',
    alignItems: 'center',
  },

  placeholderText: {
    color: '#8b949e',
    fontSize: 12,
    marginBottom: 4,
  },

  placeholderHint: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});