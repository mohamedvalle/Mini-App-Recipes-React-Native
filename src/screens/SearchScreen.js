// src/screens/SearchScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { searchMealsByName } from '../api/mealApi';
import BackButton from '../components/BackButton';

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    if (query.trim() === '') return;
    try {
      setLoading(true);
      setSearched(true);
      const data = await searchMealsByName(query.trim());
      setResults(data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <BackButton onPress={() => navigation.goBack()} />
      </View>

      <Text style={styles.title}>Rechercher un plat</Text>

      {/* Barre de recherche */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color={colors.textMuted} />
        <TextInput
          style={styles.input}
          placeholder="Ex : Arrabiata, Chicken..."
          placeholderTextColor={colors.textMuted}
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
          autoCapitalize="none"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')}>
            <Ionicons name="close-circle" size={20} color={colors.textMuted} />
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
        <Text style={styles.searchButtonText}>Rechercher</Text>
      </TouchableOpacity>

      {loading && (
        <ActivityIndicator color={colors.primary} style={{ marginTop: 24 }} />
      )}

      {!loading && (
        <FlatList
          data={results}
          keyExtractor={(item) => item.idMeal}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.resultRow}
              activeOpacity={0.85}
              onPress={() =>
                navigation.navigate('Detail', {
                  mealId: item.idMeal,
                  mealName: item.strMeal,
                })
              }
            >
              <Image
                source={{ uri: item.strMealThumb }}
                style={styles.thumb}
              />
              <View style={styles.resultBody}>
                <Text style={styles.resultName} numberOfLines={2}>
                  {item.strMeal}
                </Text>
                <Text style={styles.resultMeta}>
                  {item.strCategory} · {item.strArea}
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={colors.textMuted}
              />
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            searched && !loading ? (
              <Text style={styles.empty}>
                Aucun plat trouvé pour « {query} ».
              </Text>
            ) : null
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    marginHorizontal: 16,
    paddingHorizontal: 14,
    borderRadius: 14,
    height: 50,
  },
  input: {
    flex: 1,
    marginLeft: 8,
    fontSize: 15,
    color: colors.text,
  },
  searchButton: {
    backgroundColor: colors.primary,
    marginHorizontal: 16,
    marginTop: 12,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchButtonText: {
    color: colors.textLight,
    fontWeight: '700',
    fontSize: 15,
  },
  listContent: {
    padding: 16,
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 10,
    marginBottom: 12,
  },
  thumb: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  resultBody: {
    flex: 1,
    marginHorizontal: 12,
  },
  resultName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  resultMeta: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 2,
  },
  empty: {
    textAlign: 'center',
    color: colors.textMuted,
    marginTop: 32,
  },
});
