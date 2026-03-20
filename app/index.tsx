import { Redirect } from 'expo-router';

export default function Index() {
  const isFirstLaunch = false;

  if (isFirstLaunch) {
    return <Redirect href="/(onboarding)" />;
  }

  return <Redirect href="/(main)" />;
}
