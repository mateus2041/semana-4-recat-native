import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../navigation/types';
import { planets } from '../data/mockData';
import { useItemsStore } from '../stores/itemsStore';
import { useSavedStore } from '../stores/savedStore';
import { theme } from '../theme';

type Props = NativeStackScreenProps<HomeStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const setSelectedPlanet = useItemsStore((state) => state.setSelectedPlanet);
  const addItem = useSavedStore((state) => state.addItem);

  return (
    <FlatList
      data={planets}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.card}
          onPress={() => {
            setSelectedPlanet(item);
            navigation.navigate('Detail', { planetId: item.id });
          }}
        >
          <Image source={{ uri: item.image }} style={styles.image} />
          <View style={styles.info}>
            <Text style={styles.title}>{item.name}</Text>
            <Text>{item.distanceFromSun}</Text>
            <TouchableOpacity style={styles.button} onPress={() => addItem(item)}>
              <Text style={styles.buttonText}>Guardar</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: theme.colors.white,
    margin: 10,
    padding: 10,
    borderRadius: 10,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  info: {
    marginLeft: 10,
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  button: {
    marginTop: 8,
    backgroundColor: theme.colors.primary,
    padding: 8,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
  },
});
