# Sistema Bancario React Native

## `src/types/index.ts`

```ts
export interface Item {
  id: string;
  name: string;
  imageUri: string;
  subtitle: string;
  balance: string;
  type: string;
}
```

---

## `src/data/mockData.ts`

```ts
import { Item } from '../types';

export const MOCK_ITEMS: Item[] = [
  {
    id: '1',
    name: 'Cuenta de Ahorros Premium',
    subtitle: 'Ahorra con beneficios exclusivos y transferencias gratis',
    imageUri: 'https://picsum.photos/seed/bank1/300/200',
    balance: '8,500,000',
    type: 'Cuenta de Ahorros',
  },
  {
    id: '2',
    name: 'Cuenta Corriente Empresarial',
    subtitle: 'Gestión financiera para negocios y empresas',
    imageUri: 'https://picsum.photos/seed/bank2/300/200',
    balance: '25,300,000',
    type: 'Cuenta Corriente',
  },
  {
    id: '3',
    name: 'Tarjeta de Crédito Gold',
    subtitle: 'Compras internacionales y beneficios premium',
    imageUri: 'https://picsum.photos/seed/bank3/300/200',
    balance: '12,000,000',
    type: 'Tarjeta de Crédito',
  },
  {
    id: '4',
    name: 'Crédito Hipotecario Familiar',
    subtitle: 'Financia tu vivienda con tasas preferenciales',
    imageUri: 'https://picsum.photos/seed/bank4/300/200',
    balance: '150,000,000',
    type: 'Crédito',
  },
];
```

---

## `src/components/ItemCard.tsx`

```tsx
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

const styles =
```

