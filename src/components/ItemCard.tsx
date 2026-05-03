import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { Planet } from "../types";
import { COLORS, SPACING, TYPOGRAPHY } from "../theme";

interface Props {
  item: Planet;
}

const ItemCard: React.FC<Props> = ({ item }) => {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.type}>{item.type}</Text>
      <Text style={styles.info}>Distancia: {item.distanceFromSun}</Text>
      <Text style={styles.info}>Lunas: {item.moons}</Text>
      <Text style={styles.description}>{item.description}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    padding: SPACING.medium,
    marginBottom: SPACING.medium,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 10,
    marginBottom: SPACING.small,
  },
  name: {
    fontSize: TYPOGRAPHY.title,
    color: COLORS.primary,
    fontWeight: "bold",
  },
  type: {
    fontSize: TYPOGRAPHY.subtitle,
    color: COLORS.secondary,
  },
  info: {
    fontSize: TYPOGRAPHY.body,
    color: COLORS.text,
  },
  description: {
    fontSize: TYPOGRAPHY.body,
    color: COLORS.subtext,
    marginTop: SPACING.small,
  },
});

export default ItemCard;