// Proyecto Final - Calculadora en React Native
// Curso React Avanzado Tec Milenio
// Bernardo Moya Jiménez
// Agosto 2025

// Pantalla de inicio con navegación a la calculadora y a la pantalla de información

// Importaciones necesarias
import { Link } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";


// Componente principal de la pantalla de inicio
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Screen</Text>
      <Text style={styles.subtitle}>Bienvenido a la App calculadora</Text>
      <Link href="/AppNative">
        <Image
          style={styles.image}
          source={{
            uri: "https://img.icons8.com/color/480/apple-calculator.png",
          }}
        />
      </Link>

      <Link href="/InfoScreen" style={styles.link}>
        <Text style={styles.linkText}>Acerca de la app</Text>
      </Link>

      
    </View>
  );
}

// Estilos para la pantalla de inicio
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 20,
  },
  image: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  link: {
    marginVertical: 10,
  },
  linkText: {
    color: "blue",
    fontSize: 18,
    textDecorationLine: "none",
    textAlign: "center",
  },
  footer: {
    marginTop: 30,
    fontSize: 14,
    textAlign: "center",
    color: "#666",
  },
});
