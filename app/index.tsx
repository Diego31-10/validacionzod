import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { NameInput } from '../components/NameInput';
import { EmailInput } from '../components/EmailInput';
import { PasswordInput } from '../components/PasswordInput';

export default function Index() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [nameValid, setNameValid] = useState(false);
  const [emailValid, setEmailValid] = useState(false);
  const [passwordValid, setPasswordValid] = useState(false);

  const isFormValid = nameValid && emailValid && passwordValid;

  const handleSubmit = () => {
    if (isFormValid) {
      alert(`✅ Formulario válido\n\nNombre: ${name}\nEmail: ${email}\nCédula: ${password}`);
    } else {
      alert('❌ Por favor complete todos los campos correctamente');
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPassword('');
    setNameValid(false);
    setEmailValid(false);
    setPasswordValid(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.content}>
            <Text style={styles.title}>Formulario de Registro</Text>
            <Text style={styles.subtitle}>Complete todos los campos</Text>
            
            <NameInput
              value={name}
              onChangeText={setName}
              onValidationChange={setNameValid}
            />

            <EmailInput
              value={email}
              onChangeText={setEmail}
              onValidationChange={setEmailValid}
            />

            <PasswordInput
              value={password}
              onChangeText={setPassword}
              onValidationChange={setPasswordValid}
            />

            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={[styles.button, !isFormValid && styles.buttonDisabled]}
                onPress={handleSubmit}
                disabled={!isFormValid}
              >
                <Text style={styles.buttonText}>Enviar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, styles.buttonSecondary]}
                onPress={handleReset}
              >
                <Text style={[styles.buttonText, styles.buttonSecondaryText]}>
                  Limpiar
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.info}>
              <Text style={styles.infoTitle}>Estado de validación:</Text>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Nombre:</Text>
                <Text style={nameValid ? styles.valid : styles.invalid}>
                  {nameValid ? '✅ Válido' : '❌ Inválido'}
                </Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Email:</Text>
                <Text style={emailValid ? styles.valid : styles.invalid}>
                  {emailValid ? '✅ Válido' : '❌ Inválido'}
                </Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Cédula:</Text>
                <Text style={passwordValid ? styles.valid : styles.invalid}>
                  {passwordValid ? '✅ Válido' : '❌ Inválido'}
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 30,
    textAlign: 'center',
    color: '#666',
  },
  buttonContainer: {
    marginTop: 20,
    gap: 12,
  },
  button: {
    backgroundColor: '#007AFF',
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonSecondary: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonSecondaryText: {
    color: '#007AFF',
  },
  info: {
    marginTop: 30,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 5,
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
  },
  valid: {
    fontSize: 14,
    color: '#34C759',
    fontWeight: '600',
  },
  invalid: {
    fontSize: 14,
    color: '#FF3B30',
    fontWeight: '600',
  },
});