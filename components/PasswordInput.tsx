import React, { useState, useEffect } from 'react';
import {
  TextInput,
  View,
  Text,
  StyleSheet,
  TextInputProps,
  TouchableOpacity,
} from 'react-native';
import Animated, {
  FadeInDown,
  FadeOutUp,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { passwordSchema } from '../lib/schemas/passwordSchema';
import { ZodError } from 'zod';

interface PasswordInputProps extends Omit<TextInputProps, 'value' | 'onChangeText'> {
  value: string;
  onChangeText: (text: string) => void;
  onValidationChange?: (isValid: boolean) => void;
}

export const PasswordInput: React.FC<PasswordInputProps> = ({
  value,
  onChangeText,
  onValidationChange,
  ...rest
}) => {
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const [isSecure, setIsSecure] = useState(true);
  const shakeAnimation = useSharedValue(0);

  const validatePassword = (password: string) => {
    try {
      passwordSchema.parse(password);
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
    validatePassword(value);
  };

  const handleChangeText = (text: string) => {
    // Solo permitir números
    const filteredText = text.replace(/[^0-9]/g, '');
    onChangeText(filteredText);
    if (touched) {
      validatePassword(filteredText);
    }
  };

  useEffect(() => {
    if (touched) {
      validatePassword(value);
    }
  }, [value, touched]);

  const hasError = touched && error !== null;

  return (
    <View style={styles.container}>
      <Animated.View style={[animatedStyle]}>
        <View style={styles.inputContainer}>
          <TextInput
            {...rest}
            value={value}
            onChangeText={handleChangeText}
            onBlur={handleBlur}
            keyboardType="numeric"
            maxLength={10}
            secureTextEntry={isSecure}
            autoCapitalize="none"
            autoCorrect={false}
            placeholder="Ingrese su cédula (10 dígitos)"
            placeholderTextColor="#999"
            style={[
              styles.input,
              hasError && styles.inputError,
            ]}
          />
          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() => setIsSecure(!isSecure)}
          >
            <Text style={styles.eyeIcon}>{isSecure ? '👁️' : '👁️‍🗨️'}</Text>
          </TouchableOpacity>
        </View>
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
  inputContainer: {
    position: 'relative',
  },
  input: {
    height: 50,
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingRight: 50,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  inputError: {
    borderColor: '#ff3b30',
    borderWidth: 2,
  },
  eyeButton: {
    position: 'absolute',
    right: 15,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  eyeIcon: {
    fontSize: 20,
  },
  errorText: {
    color: '#ff3b30',
    fontSize: 14,
    marginTop: 5,
    marginLeft: 5,
  },
});