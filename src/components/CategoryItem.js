// src/components/CategoryItem.js
import React from 'react';
import { TouchableOpacity, Image, Text, StyleSheet, View } from 'react-native';
import { colors } from '../theme/colors';

// Un élément de la liste horizontale des catégories.
// Devient rouge quand il est sélectionné (comme sur la maquette).
export default function CategoryItem({ category, selected, onPress }) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={styles.wrapper}
    >
      <View
        style={[styles.imageBox, selected && styles.imageBoxSelected]}
      >
        <Image
          source={{ uri: category.strCategoryThumb }}
          style={styles.image}
          resizeMode="contain"
        />
      </View>
      <Text
        style={[styles.label, selected && styles.labelSelected]}
        numberOfLines={1}
      >
        {category.strCategory}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: 92,
    marginRight: 12,
    alignItems: 'center',
  },
  imageBox: {
    width: 92,
    height: 78,
    borderRadius: 16,
    backgroundColor: colors.card,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.cardBorder,
  },
  imageBoxSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  image: {
    width: 64,
    height: 64,
  },
  label: {
    marginTop: 6,
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },
  labelSelected: {
    color: colors.primary,
    fontWeight: '700',
  },
});
