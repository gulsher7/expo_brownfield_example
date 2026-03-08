import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { getSimpsonsImageUrl } from '../services/imageUrl';
import { fetchCharacterById } from '../services/simpsonsApi';
import type { Character } from '../types/character';

type CharacterDetailsScreenProps = {
  characterId: string;
  onBack: () => void;
};

export default function CharacterDetailsScreen({ characterId, onBack }: CharacterDetailsScreenProps) {
  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const imageUrl = getSimpsonsImageUrl(character?.portrait_path, 500);

  useEffect(() => {
    let isMounted = true;

    const loadCharacter = async () => {
      setLoading(true);
      setError('');

      try {
        const data = await fetchCharacterById(characterId);
        if (isMounted) {
          setCharacter(data);
        }
      } catch {
        if (isMounted) {
          setError('Could not load character details. Please try again.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadCharacter();
    return () => {
      isMounted = false;
    };
  }, [characterId]);

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>Back</Text>
      </TouchableOpacity>

      {loading ? (
        <View style={styles.centerState}>
          <ActivityIndicator size="large" color="#0f62fe" />
          <Text style={styles.helperText}>Loading details...</Text>
        </View>
      ) : error ? (
        <View style={styles.centerState}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : character ? (
        <ScrollView contentContainerStyle={styles.content}>
          {imageUrl ? (
            <Image source={{ uri: imageUrl }} style={styles.image} />
          ) : (
            <View style={styles.imageFallback}>
              <Text style={styles.imageFallbackText}>
                {(character.name?.charAt(0) || '?').toUpperCase()}
              </Text>
            </View>
          )}

          <Text style={styles.name}>{character.name}</Text>
          <Text style={styles.meta}>Occupation: {character.occupation || 'Unknown'}</Text>
          <Text style={styles.meta}>Age: {character.age ?? 'Unknown'}</Text>
          <Text style={styles.meta}>Gender: {character.gender ?? 'Unknown'}</Text>
          <Text style={styles.meta}>Status: {character.status ?? 'Unknown'}</Text>
          <Text style={styles.meta}>Birthdate: {character.birthdate ?? 'Unknown'}</Text>

          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>
            {character.description || 'No description available for this character.'}
          </Text>
        </ScrollView>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f7fb',
    padding: 20,
  },
  backButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#e5e7eb',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 12,
  },
  backButtonText: {
    fontWeight: '700',
    color: '#111827',
  },
  centerState: {
    marginTop: 30,
    alignItems: 'center',
  },
  helperText: {
    marginTop: 10,
    color: '#4b5563',
  },
  errorText: {
    color: '#dc2626',
  },
  content: {
    paddingBottom: 40,
  },
  image: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 16,
    backgroundColor: '#e5e7eb',
    marginBottom: 14,
  },
  imageFallback: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 16,
    backgroundColor: '#dbeafe',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  imageFallbackText: {
    fontSize: 60,
    fontWeight: '700',
    color: '#1d4ed8',
  },
  name: {
    fontSize: 28,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 8,
  },
  meta: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 4,
  },
  sectionTitle: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: '#374151',
  },
});
