import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { getSimpsonsImageUrl } from '../services/imageUrl';
import type { Character } from '../types/character';

type CharacterCardProps = {
  character: Character;
  onPress: () => void;
};

export default function CharacterCard({ character, onPress }: CharacterCardProps) {
  const imageUrl = getSimpsonsImageUrl(character.portrait_path, 200);

  return (
    <Pressable style={styles.characterCard} onPress={onPress}>
      {imageUrl ? (
        <Image source={{ uri: imageUrl }} style={styles.avatar} />
      ) : (
        <View style={styles.avatarFallback}>
          <Text style={styles.avatarFallbackText}>
            {(character.name?.charAt(0) || '?').toUpperCase()}
          </Text>
        </View>
      )}
      <View style={styles.characterInfo}>
        <Text style={styles.characterName}>{character.name}</Text>
        <Text numberOfLines={2} style={styles.characterMeta}>
          {character.occupation || 'Occupation unknown'}
        </Text>
        {character.age ? <Text style={styles.characterMeta}>Age: {character.age}</Text> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  characterCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  avatar: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#e5e7eb',
  },
  avatarFallback: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#dbeafe',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarFallbackText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1d4ed8',
  },
  characterInfo: {
    minHeight: 60,
  },
  characterName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  characterMeta: {
    marginTop: 3,
    color: '#4b5563',
    fontSize: 12,
  },
});
