// Proyecto Final - Calculadora en React Native
// Curso React Avanzado Tec Milenio
// Bernardo Moya Jiménez
// Agosto 2025
// Pantalla de error 404 personalizada con navegación a la pantalla de inicio

// Importaciones necesarias
import { Link, Stack } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

// Componente principal de la pantalla de error 404
export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <ThemedView style={styles.container}>
        <ThemedText type="title">Esta página no existe</ThemedText>
        <Link href="/HomeScreenNative" style={styles.link}>
          <ThemedText type="link">Ir a la pantalla de inicio</ThemedText>
        </Link>
      </ThemedView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});
