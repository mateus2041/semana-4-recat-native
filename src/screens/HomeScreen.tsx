import React, { useState } from "react";
import {
  View,
  TextInput,
  FlatList,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { planets } from "../data/mockData";
import ItemCard from "../components/ItemCard";
import { COLORS, SPACING } from "../theme";

const HomeScreen = () => {
  const [search, setSearch] = useState("");

  const filteredPlanets = planets.filter((planet) =>
    planet.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Buscar planeta..."
        placeholderTextColor="#999"
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredPlanets}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ItemCard item={item} />}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.medium,
  },
  search: {
    backgroundColor: COLORS.card,
    color: COLORS.text,
    padding: SPACING.medium,
    borderRadius: 10,
    marginBottom: SPACING.medium,
  },
});

export default HomeScreen;