import { router, useLocalSearchParams } from 'expo-router';
import LoginScreen from '../src/screens/LoginScreen';

export default function LoginRoute() {
  const params = useLocalSearchParams<{ email?: string }>();
  const emailParam = Array.isArray(params.email) ? params.email[0] : params.email;

  return (
    <LoginScreen
      defaultEmail={emailParam ?? ''}
      onLoginSuccess={(email) => {
        router.replace({ pathname: '/home', params: { email } });
      }}
      onGoToSignup={() => router.push('/signup')}
    />
  );
}
