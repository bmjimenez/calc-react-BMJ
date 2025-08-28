// Proyecto Final - Calculadora en React Native
// Curso React Avanzado Tec Milenio
// Bernardo Moya Jiménez
// Agosto 2025

// Componente principal de la calculadora con tema oscuro y manejo de errores

// Importaciones necesarias
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";


// Componente principal de la aplicación de la calculadora
export default function App() {
  const [display, setDisplay] = useState("0");
  const [numPrevio, setNumPrevio] = useState(null);
  const [operador, setOperador] = useState(null);
  const [numSiguiente, setNumSiguiente] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [errorTimeout, setErrorTimeout] = useState(null);
  const [isError, setIsError] = useState(false);

  const router = useRouter(); // ✅ Hook de expo-router para ir a home

  // ✅ Función para formatear números
  // ✅ Muestra enteros sin decimales y floats con 3 decimales
  // ✅ Si el número es entero, lo convierte a string
  // ✅ Si es float, lo redondea a 3 decimales
  const formateaNumero = (num) => {
    const parsed = parseFloat(num);
    return Number.isInteger(parsed) ? String(parsed) : parsed.toFixed(3);
  };

  // Función para convertir el display a número, devolviendo 0 si no es un número válido
  const parseDisplay = () => parseFloat(display) || 0;

  // Función para manejar la entrada de dígitos
  // Si se está esperando el siguiente número, reinicia el display
  // Si hay un error, reinicia el display
  // Si el display es "0", reemplaza con el nuevo dígito
  // Si no, concatena el dígito al display actual
  // Si el display es un número válido, lo convierte a string
  // Si no, muestra "0"
  const inputDigito = (digito) => {
    if (numSiguiente) {
      setDisplay(String(digito));
      setIsError(false);
      setNumSiguiente(false);
    } else {
      if (display === "0" || isError) {
        setDisplay(String(digito));
        setIsError(false);
      } else {
        setDisplay(display + String(digito));
      }
    }
  };

  // Función para limpiar todos los estados de la calculadora
  // Resetea el display, número previo, operador, estado de espera y error
  const clearAll = () => {
    setDisplay("0");
    setNumPrevio(null);
    setOperador(null);
    setNumSiguiente(false);
    setIsError(false);
  };

  // Función para manejar el botón de retroceso
  // Si no hay un error, elimina el último dígito del display
  // Si el display queda vacío, lo resetea a "0"
  const backspace = () => {
    if (!isError) {
      setDisplay((d) => (d.length > 1 ? d.slice(0, -1) : "0"));
    }
  };

  // Función para realizar cálculos básicos
  // Maneja suma, resta, multiplicación y división
  // En caso de división por cero, muestra un error temporal
  // Restaura el valor anterior después de 2 segundos
  // No cambia el valor si hay un error
  const calcula = (a, operador, b) => {
    a = parseFloat(a);
    b = parseFloat(b);
    switch (operador) {
      case "+": return a + b;
      case "-": return a - b;
      case "*": return a * b;
      case "/":
        if (b === 0) {
          if (errorTimeout) clearTimeout(errorTimeout);
          setDisplay("Error división por 0");
          setIsError(true);
          const timeout = setTimeout(() => {
            setDisplay(formateaNumero(a));
            setIsError(false);
          }, 2000);
          setErrorTimeout(timeout);
          return null;
        }
        return a / b;
      default: return b;
    }
  };

  // Función para manejar los operadores
  // Si no hay operador previo, lo establece
  // Si ya hay un operador, calcula el resultado con el operador previo y el número actual
  // Actualiza el display con el resultado formateado
  // Establece el nuevo operador y espera el siguiente número
  const manejaOperador = (sigOp) => {
    const numActual = parseDisplay();
    if (numPrevio == null) {
      setNumPrevio(numActual);
    } else if (operador) {
      const resultado = calcula(numPrevio, operador, numActual);
      if (resultado !== null) {
        setNumPrevio(resultado);
        setDisplay(formateaNumero(resultado));
      }
    }
    setOperador(sigOp);
    setNumSiguiente(true);
  };


  // ✅ Función para manejar el botón "="
  // ✅ Si hay un operador y un número previo, realiza el cálculo
  // ✅ Muestra el resultado en el display si es válido
  // ✅ Resetea el número previo y el operador
  // ✅ Establece el estado para esperar el siguiente número
  // ✅ Formatea el resultado antes de mostrarlo
  // ✅ No realiza cálculos si hay un error previo
  const manejaIgual = () => {
    if (operador && numPrevio != null) {
      const numActual = parseDisplay();
      const resultado = calcula(numPrevio, operador, numActual);
      if (resultado !== null) {
        setDisplay(formateaNumero(resultado));
        setNumPrevio(null);
        setOperador(null);
        setNumSiguiente(true);
      }
    }
  };

  // Función para alternar entre modo oscuro y claro
  const toggleTheme = () => setDarkMode(!darkMode);

  // Función para manejar la navegación a la pantalla de inicio desde el botón "Home"
  const goHome = () => {
    router.push("/");  // ✅ Navega a la raíz
  };

  // Función para renderizar los botones de la calculadora
  // Recibe la etiqueta, colores, función onPress y flex (ancho) como parámetros
  const renderBoton = (label, bgColor, textColor, onPress, flex = 1) =>
  (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: bgColor, flex }]}
      onPress={onPress}
    >
      <Text style={[styles.buttonText, { color: textColor }]}>{label}</Text>
    </TouchableOpacity>
  );
  // Renderizado del componente principal de la calculadora, botones y display
  return (

    <View style={[styles.container, { backgroundColor: darkMode ? "#1c1c1c" : "#f0f0f0" }]}>
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.themeButton} onPress={toggleTheme}>
          <Text style={styles.themeButtonText}>
            {darkMode ? "Modo Luz" : "Modo Oscuro"}
          </Text>

        </TouchableOpacity>
        <TouchableOpacity style={styles.homeButton} onPress={goHome}>
          <Text style={styles.homeButtonText}>
            Home
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.display}>
        <Text
          style={{
            color: isError ? "red" : "white",
            fontSize: isError ? 28 : 48,
            textAlign: "right",
          }}
        >
          {display}
        </Text>
      </View>

      <View style={styles.row}>
        {renderBoton("AC", "#a5a5a5", "white", clearAll)}
        {renderBoton("⌫", "#a5a5a5", "white", backspace)}
        {renderBoton(".", "#333333", "white", () => inputDigito("."))}
        {renderBoton("/", "#F89B10", "white", () => manejaOperador("/"))}
      </View>

      <View style={styles.row}>
        {renderBoton("7", "#333333", "white", () => inputDigito(7))}
        {renderBoton("8", "#333333", "white", () => inputDigito(8))}
        {renderBoton("9", "#333333", "white", () => inputDigito(9))}
        {renderBoton("*", "#F89B10", "white", () => manejaOperador("*"))}
      </View>

      <View style={styles.row}>
        {renderBoton("4", "#333333", "white", () => inputDigito(4))}
        {renderBoton("5", "#333333", "white", () => inputDigito(5))}
        {renderBoton("6", "#333333", "white", () => inputDigito(6))}
        {renderBoton("-", "#F89B10", "white", () => manejaOperador("-"))}
      </View>

      <View style={styles.row}>
        {renderBoton("1", "#333333", "white", () => inputDigito(1))}
        {renderBoton("2", "#333333", "white", () => inputDigito(2))}
        {renderBoton("3", "#333333", "white", () => inputDigito(3))}
        {renderBoton("+", "#F89B10", "white", () => manejaOperador("+"))}
      </View>

      <View style={styles.row}>
        {renderBoton("0", "#333333", "white", () => inputDigito(0), 2)}
        {renderBoton("=", "#F89B10", "white", manejaIgual, 2)}
      </View>
    </View>
  );
}// Fin del componente principal App

// Estilos para la aplicación de la calculadora
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    justifyContent: "flex-end",
  },
  topBar: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 10,
},
  display: {
    height: 140,
    backgroundColor: "#a5a5a5",
    justifyContent: "flex-end",
    alignItems: "flex-end",
    paddingRight: 20,
    borderRadius: 8,
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    marginBottom: 10,
  },
  button: {
    flex: 1,
    height: 70,
    justifyContent: "center",
    alignItems: "center",
    margin: 5,
    borderRadius: 35,
  },
  buttonText: {
    fontSize: 24,
    fontWeight: "bold",
  },
  themeButton: {
    marginBottom: 10,
    padding: 10,
    backgroundColor: "#555",
    borderRadius: 8,
  },
  themeButtonText: {
    color: "white",
    fontSize: 16,
  },
  homeButton: {
    marginBottom: 10,
    padding: 10,
    backgroundColor: "#555",
    borderRadius: 8,
  },
  homeButtonText: {
    color: "white",
    fontSize: 16,
    
  },
  
});
