// Proyecto Final - Calculadora en React Native
// Curso React Avanzado Tec Milenio
// Bernardo Moya Jiménez
// Agosto 2025

// Pantalla de información sobre la aplicación y el autor

// Importaciones necesarias
import { Link } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";

// Componente principal de la pantalla de información
export default function InfoScreen(){
     return (
            <View style={styles.container}>
                <Text style={styles.title}>Calculadora b&aacute;sica</Text>
                <Text style={styles.subtitle}>Bernardo Moya Jim&eacute;nez</Text>
                <Text style={styles.subtitle}>Agosto 2025</Text>
                <Text style={styles.subtitle}>Curso React Avanzado Tec Milenio</Text>
                <Text style={styles.subtitle}>Proyecto Final</Text>
                <Link type="image/png" sizes="120x120" rel="icon" href=".../icons8-calculator-color-120.png"></Link>
                <Image 
                style={styles.image}
                source={{ uri: "https://img.icons8.com/color/480/apple-calculator.png" }}
                />
                <Link href="/" style={{ marginTop: 20 }}>
                <Text style={styles.linkText}>Ir al home</Text>
                </Link>
            </View>
        )
}

// Estilos para la pantalla de información
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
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
  
});
