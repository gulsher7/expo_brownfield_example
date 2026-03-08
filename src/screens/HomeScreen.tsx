import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import CharacterCard from '../components/CharacterCard';
import { fetchCharacters } from '../services/simpsonsApi';
import type { Character } from '../types/character';

type HomeScreenProps = {
  signedInEmail: string;
  onLogout: () => void;
  onOpenCharacter: (id: number) => void;
};

export default function HomeScreen({ signedInEmail, onLogout, onOpenCharacter }: HomeScreenProps) {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loadingCharacters, setLoadingCharacters] = useState(false);
  const [charactersError, setCharactersError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadCharacters = async () => {
      setLoadingCharacters(true);
      setCharactersError('');
      try {
        const list = await fetchCharacters();

        console.log('list', list);
        if (isMounted) {
          setCharacters(list);
        }
      } catch {
        if (isMounted) {
          setCharactersError('Could not load Simpsons characters. Please try again.');
        }
      } finally {
        if (isMounted) {
          setLoadingCharacters(false);
        }
      }
    };

    loadCharacters();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredCharacters = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) {
      return characters;
    }

    return characters.filter((character) => {
      const nameMatch = character.name?.toLowerCase().includes(term);
      const occupationMatch = character.occupation?.toLowerCase().includes(term);
      return Boolean(nameMatch || occupationMatch);
    });
  }, [characters, searchTerm]);

  return (
    <View style={styles.container}>
      <View style={styles.homeContainer}>
        <View style={styles.homeHeader}>
          <View>
            <Text style={styles.homeTitle}>Simpsons Characters</Text>
            <Text style={styles.homeSubtitle}>Logged in as {signedInEmail}</Text>
          </View>
          <TouchableOpacity onPress={onLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        <TextInput
          value={searchTerm}
          onChangeText={setSearchTerm}
          style={styles.input}
          placeholder="Search by name or occupation"
        />

        {loadingCharacters ? (
          <View style={styles.centerState}>
            <ActivityIndicator size="large" color="#0f62fe" />
            <Text style={styles.helperText}>Loading characters...</Text>
          </View>
        ) : charactersError ? (
          <View style={styles.centerState}>
            <Text style={styles.errorText}>{charactersError}</Text>
          </View>
        ) : (
          <FlatList
            data={filteredCharacters}
            keyExtractor={(item) => item.id?.toString() ?? item.name}
            numColumns={2}
            columnWrapperStyle={styles.columnWrapper}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={<Text style={styles.helperText}>No matching characters found.</Text>}
            renderItem={({ item }) => (
              <View style={styles.cardWrapper}>
                <CharacterCard character={item} onPress={() => onOpenCharacter(item.id)} />
              </View>
            )}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f7fb',
    padding: 20,
  },
  homeContainer: {
    flex: 1,
  },
  homeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  homeTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  homeSubtitle: {
    marginTop: 4,
    color: '#4b5563',
  },
  logoutText: {
    color: '#ef4444',
    fontWeight: '700',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    backgroundColor: '#fff',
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
    marginBottom: 8,
  },
  listContent: {
    paddingBottom: 30,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  cardWrapper: {
    flex: 1,
    maxWidth: '48.5%',
  },
});
