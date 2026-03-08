import { router, useLocalSearchParams } from 'expo-router';
import HomeScreen from '../src/screens/HomeScreen';

export default function HomeRoute() {
  const params = useLocalSearchParams<{ email?: string }>();
  const emailParam = Array.isArray(params.email) ? params.email[0] : params.email;

  return (
    <HomeScreen
      signedInEmail={emailParam ?? 'guest@local'}
      onOpenCharacter={(id) => {
        router.push(`/character/${id}`);
      }}
      onLogout={() => {
        router.replace('/login');
      }}
    />
  );
}
