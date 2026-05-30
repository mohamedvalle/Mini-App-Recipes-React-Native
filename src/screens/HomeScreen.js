// src/screens/HomeScreen.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { getCategories, getMealsByCategory } from '../api/mealApi';
import CategoryItem from '../components/CategoryItem';
import MealCard from '../components/MealCard';
import Loader from '../components/Loader';

export default function HomeScreen({ navigation }) {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [meals, setMeals] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingMeals, setLoadingMeals] = useState(false);
  const [error, setError] = useState(null);

  // 1) Charger les catégories au montage de l'écran
  useEffect(() => {
    (async () => {
      try {
        const data = await getCategories();
        setCategories(data);
        // On sélectionne la première catégorie par défaut
        if (data.length > 0) {
          setSelectedCategory(data[0].strCategory);
        }
      } catch (e) {
        setError(e.message);
      } finally {
        setLoadingCategories(false);
      }
    })();
  }, []);

  // 2) Charger les plats à chaque changement de catégorie sélectionnée
  useEffect(() => {
    if (!selectedCategory) return;
    (async () => {
      try {
        setLoadingMeals(true);
        const data = await getMealsByCategory(selectedCategory);
        setMeals(data);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoadingMeals(false);
      }
    })();
  }, [selectedCategory]);

  if (loadingCategories) {
    return <Loader message="Chargement des catégories..." />;
  }

  if (error) {
    return (
      <SafeAreaView style={styles.center}>
        <Ionicons name="cloud-offline-outline" size={48} color={colors.textMuted} />
        <Text style={styles.errorText}>{error}</Text>
      </SafeAreaView>
    );
  }

  // En-tête de la liste : barre de titre + catégories + sous-titre
  const ListHeader = (
    <View>
      <View style={styles.topBar}>
        <Text style={styles.appTitle}>Categories</Text>
        <TouchableOpacity
          style={styles.searchBtn}
          onPress={() => navigation.navigate('Search')}
          activeOpacity={0.8}
        >
          <Ionicons name="search" size={22} color={colors.text} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={categories}
        keyExtractor={(item) => item.idCategory}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesRow}
        renderItem={({ item }) => (
          <CategoryItem
            category={item}
            selected={item.strCategory === selectedCategory}
            onPress={() => setSelectedCategory(item.strCategory)}
          />
        )}
      />

      <Text style={styles.sectionTitle}>
        Plats de la catégorie : {selectedCategory}
      </Text>

      {loadingMeals && (
        <ActivityIndicator
          color={colors.primary}
          style={{ marginVertical: 16 }}
        />
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={loadingMeals ? [] : meals}
        keyExtractor={(item) => item.idMeal}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={ListHeader}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <MealCard
            meal={item}
            onPress={() =>
              navigation.navigate('Detail', {
                mealId: item.idMeal,
                mealName: item.strMeal,
              })
            }
          />
        )}
        ListEmptyComponent={
          !loadingMeals && (
            <Text style={styles.empty}>Aucun plat dans cette catégorie.</Text>
          )
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: 24,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  appTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
  },
  searchBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoriesRow: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: colors.text,
    paddingHorizontal: 16,
    marginTop: 8,
    marginBottom: 14,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  columnWrapper: {
    gap: 14,
  },
  empty: {
    textAlign: 'center',
    color: colors.textMuted,
    marginTop: 24,
  },
  errorText: {
    marginTop: 12,
    color: colors.textMuted,
    textAlign: 'center',
  },
});
