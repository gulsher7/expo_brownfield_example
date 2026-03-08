import { router, useLocalSearchParams } from 'expo-router';
import CharacterDetailsScreen from '../../src/screens/CharacterDetailsScreen';

export default function CharacterDetailsRoute() {
  const params = useLocalSearchParams<{ id?: string }>();
  const idParam = Array.isArray(params.id) ? params.id[0] : params.id;

  return (
    <CharacterDetailsScreen
      characterId={idParam ?? '1'}
      onBack={() => {
        router.back();
      }}
    />
  );
}
