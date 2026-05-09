import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useSavedStore } from '../stores/savedStore';
import { theme } from '../theme';

export default function SavedScreen() {
  const savedItems = useSavedStore((state) => state.savedItems);
  const removeItem = useSavedStore((state) => state.removeItem);
  const clearItems = useSavedStore((state) => state.clearItems);

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.clearButton} onPress={clearItems}>
        <Text style={styles.clearText}>Limpiar Guardados</Text>
      </TouchableOpacity>

      <FlatList
        data={savedItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.name}</Text>
            <TouchableOpacity onPress={() => removeItem(item.id)}>
              <Text style={styles.remove}>Quitar</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text>No hay planetas guardados.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  clearButton: {
    backgroundColor: theme.colors.secondary,
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
  },
  clearText: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    backgroundColor: theme.colors.white,
    marginBottom: 10,
    borderRadius: 8,
  },
  title: {
    fontSize: 18,
  },
  remove: {
    color: theme.colors.danger,
    fontWeight: 'bold',
  },
});
