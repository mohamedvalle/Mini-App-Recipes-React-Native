// src/screens/DetailScreen.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import {
  getMealById,
  extractIngredients,
  extractInstructions,
} from '../api/mealApi';
import Loader from '../components/Loader';
import BackButton from '../components/BackButton';

export default function DetailScreen({ route, navigation }) {
  const { mealId } = route.params;
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await getMealById(mealId);
        setMeal(data);
      } finally {
        setLoading(false);
      }
    })();
  }, [mealId]);

  if (loading) return <Loader message="Chargement de la recette..." />;

  if (!meal) {
    return (
      <SafeAreaView style={styles.center} edges={['top']}>
        <Text style={styles.muted}>Recette introuvable.</Text>
        <BackButton onPress={() => navigation.goBack()} />
      </SafeAreaView>
    );
  }

  const ingredients = extractIngredients(meal);
  const instructions = extractInstructions(meal);
  const youtubeId = meal.strYoutube
    ? meal.strYoutube.split('v=')[1]
    : null;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <BackButton onPress={() => navigation.goBack()} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Bloc média : vignette vidéo si dispo, sinon image */}
        {youtubeId ? (
          <TouchableOpacity
            activeOpacity={0.9}
            style={styles.videoCard}
            onPress={() => Linking.openURL(meal.strYoutube)}
          >
            <Image
              source={{
                uri: `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`,
              }}
              style={styles.media}
              resizeMode="cover"
            />
            <View style={styles.playOverlay}>
              <View style={styles.playButton}>
                <Ionicons name="play" size={26} color={colors.textLight} />
              </View>
              <Text style={styles.watchText}>Watch on YouTube</Text>
            </View>
          </TouchableOpacity>
        ) : (
          <Image
            source={{ uri: meal.strMealThumb }}
            style={styles.media}
            resizeMode="cover"
          />
        )}

        <Text style={styles.title}>{meal.strMeal}</Text>

        {/* Tags (catégorie / zone) */}
        <View style={styles.tagsRow}>
          {!!meal.strCategory && (
            <View style={styles.tag}>
              <Text style={styles.tagText}>{meal.strCategory}</Text>
            </View>
          )}
          {!!meal.strArea && (
            <View style={styles.tag}>
              <Text style={styles.tagText}>{meal.strArea}</Text>
            </View>
          )}
        </View>

        {/* Ingrédients */}
        <Text style={styles.sectionTitle}>Ingredients</Text>
        <View style={styles.ingredientsBox}>
          {ingredients.map((item) => (
            <View key={item.id} style={styles.ingredientRow}>
              <View style={styles.bulletRow}>
                <View style={styles.bullet} />
                <Text style={styles.ingredientName}>{item.ingredient}</Text>
              </View>
              <Text style={styles.ingredientMeasure}>{item.measure}</Text>
            </View>
          ))}
        </View>

        {/* Instructions */}
        <Text style={styles.sectionTitle}>Instructions</Text>
        <View style={styles.stepsBox}>
          {instructions.map((step, index) => (
            <View key={step.id} style={styles.stepRow}>
              <View style={styles.stepBadge}>
                <Text style={styles.stepNumber}>{index + 1}</Text>
              </View>
              <Text style={styles.stepText}>{step.text}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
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
  },
  muted: { color: colors.textMuted, marginBottom: 16 },
  header: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 6,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  media: {
    width: '100%',
    height: 220,
    borderRadius: 18,
    backgroundColor: colors.card,
  },
  videoCard: {
    width: '100%',
    borderRadius: 18,
    overflow: 'hidden',
  },
  playOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  playButton: {
    width: 64,
    height: 46,
    borderRadius: 10,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  watchText: {
    marginTop: 10,
    color: colors.textLight,
    fontWeight: '700',
    fontSize: 13,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
    textAlign: 'center',
    marginTop: 18,
  },
  tagsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginTop: 10,
    marginBottom: 8,
  },
  tag: {
    backgroundColor: colors.card,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textMuted,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
    marginTop: 20,
    marginBottom: 10,
  },
  ingredientsBox: {},
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 12,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.text,
    marginRight: 10,
  },
  ingredientName: {
    fontSize: 15,
    color: colors.text,
    flexShrink: 1,
  },
  ingredientMeasure: {
    fontSize: 14,
    color: colors.textMuted,
    fontWeight: '500',
  },
  stepsBox: { gap: 12 },
  stepRow: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 14,
    alignItems: 'flex-start',
  },
  stepBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.step,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stepNumber: {
    color: colors.textLight,
    fontWeight: '700',
    fontSize: 13,
  },
  stepText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 21,
    color: colors.text,
  },
});
