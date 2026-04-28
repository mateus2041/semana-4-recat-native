// ============================================================
// SCREEN: HomeScreen
// ============================================================
// Pantalla principal del sistema bancario:
// muestra productos financieros y cuentas disponibles.
// ============================================================

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { Item } from '../types';
import { ItemCard } from '../components/ItemCard';
import { MOCK_ITEMS } from '../data/mockData';

export function HomeScreen(): React.JSX.Element {
  const DOMAIN_TITLE = 'Banco Digital';
  const DOMAIN_SUBTITLE = 'Gestiona tus cuentas, tarjetas y créditos';

  /**
   * Handles item card press.
   */
  function handleItemPress(item: Item): void {
    Alert.alert(
      'Producto seleccionado',
      `Has seleccionado: ${item.name}`
    );

    console.log('Item seleccionado:', item.name);
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0d1117" />

      {/* Header principal */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{DOMAIN_TITLE}</Text>
        <Text style={styles.headerSubtitle}>{DOMAIN_SUBTITLE}</Text>
      </View>

      {/* Lista de productos bancarios */}
      <ScrollView
        style={styles.listContainer}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {MOCK_ITEMS.map((item) => (
          <ItemCard
            key={item.id}
            item={item}
            onPress={handleItemPress}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0d1117',
  },

  header: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#30363d',
    backgroundColor: '#161b22',
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },

  headerSubtitle: {
    fontSize: 14,
    color: '#8b949e',
    marginTop: 4,
  },

  listContainer: {
    flex: 1,
  },

  listContent: {
    padding: 16,
  },

  emptyState: {
    alignItems: 'center',
    paddingTop: 60,
    gap: 8,
  },

  emptyText: {
    color: '#8b949e',
    fontSize: 16,
  },

  emptyHint: {
    color: '#30363d',
    fontSize: 13,
    textAlign: 'center',
  },
});