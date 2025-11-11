import React, { useState, useEffect } from 'react';
import {
  TextInput,
  View,
  Text,
  StyleSheet,
  TextInputProps,
} from 'react-native';
import Animated, {
  FadeInDown,
  FadeOutUp,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { nameSchema } from '../lib/schemas/nameSchema';
import { ZodError } from 'zod';

interface NameInputProps extends Omit<TextInputProps, 'value' | 'onChangeText'> {
  value: string;
  onChangeText: (text: string) => void;
  onValidationChange?: (isValid: boolean) => void;
}

export const NameInput: React.FC<NameInputProps> = ({
  value,
  onChangeText,
  onValidationChange,
  ...rest
}) => {
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const shakeAnimation = useSharedValue(0);

  const validateName = (name: string) => {
    try {
      nameSchema.parse(name);
      setError(null);
      onValidationChange?.(true);
      return true;
    } catch (err) {
      if (err instanceof ZodError) {
        setError(err.errors[0]?.message || 'Error de validación');
        onValidationChange?.(false);
        triggerShake();
      }
      return false;
    }
  };

  const triggerShake = () => {
    shakeAnimation.value = withSequence(
      withTiming(-10, { duration: 50 }),
      withTiming(10, { duration: 50 }),
      withTiming(-10, { duration: 50 }),
      withTiming(10, { duration: 50 }),
      withTiming(0, { duration: 50 })
    );
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: shakeAnimation.value }],
    };
  });

  const handleBlur = () => {
    setTouched(true);
    validateName(value);
  };

  const handleChangeText = (text: string) => {
    // Filtrar solo letras y espacios (NO transformar)
    const filteredText = text.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '');
    
    onChangeText(filteredText);
    
    if (touched) {
      validateName(filteredText);
    }
  };

  useEffect(() => {
    if (touched) {
      validateName(value);
    }
  }, [value, touched]);

  const hasError = touched && error !== null;

  return (
    <View style={styles.container}>
      <Animated.View style={[animatedStyle]}>
        <TextInput
          {...rest}
          value={value}
          onChangeText={handleChangeText}
          onBlur={handleBlur}
          autoCapitalize="none"
          autoCorrect={false}
          placeholder="Ingrese su nombre (Primera letra mayúscula)"
          placeholderTextColor="#999"
          style={[
            styles.input,
            hasError && styles.inputError,
          ]}
        />
      </Animated.View>

      {hasError && (
        <Animated.View
          entering={FadeInDown.duration(300)}
          exiting={FadeOutUp.duration(300)}
        >
          <Text style={styles.errorText}>{error}</Text>
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: 10,
  },
  input: {
    height: 50,
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  inputError: {
    borderColor: '#ff3b30',
    borderWidth: 2,
  },
  errorText: {
    color: '#ff3b30',
    fontSize: 14,
    marginTop: 5,
    marginLeft: 5,
  },
});