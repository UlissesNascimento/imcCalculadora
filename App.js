import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  Alert, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView,
  SafeAreaView 
} from 'react-native';

// --- 1. Constants & Logic ---

// Classification Logic
const getIMCClassification = (imc) => {
  if (imc < 18.5) return { label: 'Abaixo do peso', color: '#FFA500', message: 'Cuidado: você está abaixo do peso ideal.' };
  if (imc >= 18.5 && imc <= 24.9) return { label: 'Peso normal', color: '#4CAF50', message: 'Parabéns! Seu peso está na faixa saudável.' };
  if (imc >= 25.0 && imc <= 29.9) return { label: 'Sobrepeso', color: '#FF9800', message: 'Atenção: você está com sobrepeso.' };
  if (imc >= 30.0 && imc <= 34.9) return { label: 'Obesidade Grau I', color: '#F44336', message: 'Atenção: obesidade grau I. Procure orientação profissional.' };
  if (imc >= 35.0 && imc <= 39.9) return { label: 'Obesidade Grau II', color: '#D32F2F', message: 'Atenção: obesidade grau II. Procure orientação profissional.' };
  if (imc >= 40.0) return { label: 'Obesidade Grau III', color: '#B71C1C', message: 'Atenção: obesidade mórbida. Procure orientação profissional urgente.' };
  return { label: 'Desconhecido', color: '#9E9E9E', message: '' };
};

// --- 2. Styles ---

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    color: '#555',
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    color: '#333',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 30,
  },
  button: {
    flex: 1,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonCalculate: {
    backgroundColor: '#2196F3',
  },
  buttonClear: {
    backgroundColor: '#e0e0e0',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#eee',
  },
  imcValue: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#333',
    marginVertical: 10,
  },
  classificationLabel: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  messageText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
});

// --- 3. Main Component ---

export default function App() {
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [resultado, setResultado] = useState(null);

  const handleCalculate = () => {
    // 1. Validation: Check if empty
    if (!peso || !altura) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }

    const pesoNum = parseFloat(peso);
    const alturaNum = parseFloat(altura);

    // 2. Validation: Check for valid numbers
    if (isNaN(pesoNum) || isNaN(alturaNum)) {
      Alert.alert('Erro', 'Por favor, insira apenas números.');
      return;
    }

    // 3. Validation: Check for negative or zero
    if (pesoNum <= 0 || alturaNum <= 0) {
      Alert.alert('Erro', 'Os valores devem ser maiores que zero.');
      return;
    }

    // 4. Calculation
    const imc = pesoNum / (alturaNum * alturaNum);
    const classification = getIMCClassification(imc);

    setResultado({
      imc: imc.toFixed(2),
      ...classification
    });
  };

  const handleClear = () => {
    setPeso('');
    setAltura('');
    setResultado(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <Text style={styles.header}>Calculadora de IMC</Text>

          {/* Input Peso */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Peso (kg)</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              placeholder="Ex: 70.5"
              value={peso}
              onChangeText={setPeso}
            />
          </View>

          {/* Input Altura */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Altura (m)</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              placeholder="Ex: 1.75"
              value={altura}
              onChangeText={setAltura}
            />
          </View>

          {/* Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={[styles.button, styles.buttonClear]} onPress={handleClear}>
              <Text style={styles.buttonText}>Limpar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, styles.buttonCalculate]} onPress={handleCalculate}>
              <Text style={styles.buttonText}>Calcular IMC</Text>
            </TouchableOpacity>
          </View>

          {/* Result Area */}
          {resultado && (
            <View style={[styles.resultCard, { borderColor: resultado.color }]}>
              <Text style={{ color: '#888', fontSize: 14 }}>Seu IMC é</Text>
              <Text style={[styles.imcValue, { color: resultado.color }]}>{resultado.imc}</Text>
              <Text style={[styles.classificationLabel, { color: resultado.color }]}>{resultado.label}</Text>
              <Text style={styles.messageText}>{resultado.message}</Text>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}