import SignupScreen from '../src/screens/SignupScreen';
import { router } from 'expo-router';

export default function SignupRoute() {
  return (
    <SignupScreen
      onSignupSuccess={(email) => {
        router.push({ pathname: '/login', params: { email } });
      }}
      onGoToLogin={() => router.push('/login')}
    />
  );
}
