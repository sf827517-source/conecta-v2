import { useEffect } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';

import ConectaLogoWhite from '../assets/images/conecta_logo_white_background.png';

export default function WelcomeScreen() {
  const router = useRouter();

  useEffect(() => {
    // Redirecionamento automático após 3 segundos
    const redirectTimer = setTimeout(() => {
      router.push('/auth');
    }, 3000);

    return () => {
      clearTimeout(redirectTimer);
    };
  }, [router]);

  return (
    <View style={styles.container}>
      <Image source={ConectaLogoWhite} style={styles.conectaLogo} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  conectaLogo: {
    width: 300,
    height: 100,
    resizeMode: 'contain',
  },
});