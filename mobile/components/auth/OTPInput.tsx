import React, { useState, useRef, useEffect, useCallback } from 'react'
import { View, TextInput, StyleSheet, Text } from 'react-native'
import { Colors, Spacing } from '../../theme'

interface OTPInputProps {
  length?: number
  value: string
  onChange: (value: string) => void
  onComplete?: (value: string) => void
  autoFocus?: boolean
  disabled?: boolean
  error?: string
}

export const OTPInput = ({
  length = 6,
  value,
  onChange,
  onComplete,
  autoFocus = true,
  disabled = false,
  error,
}: OTPInputProps) => {
  const [focusedIndex, setFocusedIndex] = useState(0)
  const inputRefs = useRef<(any | null)[]>([])

  useEffect(() => {
    if (autoFocus && inputRefs.current[0]) {
      inputRefs.current[0]?.focus()
    }
  }, [autoFocus])

  useEffect(() => {
    if (value.length === length && onComplete) {
      onComplete(value)
    }
  }, [value, length, onComplete])

  const handleChange = useCallback(
    (index: number, text: string) => {
      if (text.length > 1) {
        text = text.slice(0, 1)
      }
      if (!/^\d*$/.test(text)) {
        return
      }

      const newValue =
        value.slice(0, index) + text + value.slice(index + text.length)
      const paddedValue = newValue.padEnd(length, '')

      onChange(paddedValue.slice(0, length))

      if (text && index < length - 1) {
        const nextRef = inputRefs.current[index + 1]
        nextRef?.focus()
        setFocusedIndex(index + 1)
      } else if (!text && index > 0) {
        const prevRef = inputRefs.current[index - 1]
        prevRef?.focus()
        setFocusedIndex(index - 1)
      }
    },
    [value, length, onChange],
  )

  const handleKeyPress = useCallback(
    (index: number, event: any) => {
      if (event.nativeEvent.key === 'Backspace' && !value[index] && index > 0) {
        const prevRef = inputRefs.current[index - 1]
        prevRef?.focus()
        setFocusedIndex(index - 1)
      }
    },
    [value],
  )

  return (
    <View style={styles.container}>
      <View style={styles.inputsContainer}>
        {Array.from({ length }).map((_, i) => (
          <TextInput
            key={i}
            ref={(el) => {
              inputRefs.current[i] = el
            }}
            style={[
              styles.input,
              i === focusedIndex && styles.inputFocused,
              error && styles.inputError,
              disabled && styles.inputDisabled,
            ]}
            maxLength={1}
            keyboardType="number-pad"
            textAlign="center"
            value={value[i] || ''}
            onChangeText={(text) => handleChange(i, text)}
            onKeyPress={(e) => handleKeyPress(i, e)}
            onFocus={() => setFocusedIndex(i)}
            editable={!disabled}
            autoFocus={autoFocus && i === 0}
            caretHidden={true}
            selectTextOnFocus
          />
        ))}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: Spacing.xs,
  },
  inputsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  input: {
    width: 48,
    height: 56,
    borderWidth: 2,
    borderColor: Colors.gray[300],
    borderRadius: 10,
    fontSize: 24,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.gray[900],
    backgroundColor: Colors.white,
    textAlign: 'center',
  },
  inputFocused: {
    borderColor: Colors.red,
    shadowColor: Colors.red,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  inputError: {
    borderColor: Colors.red,
  },
  inputDisabled: {
    backgroundColor: Colors.gray[100],
    color: Colors.gray[500],
  },
  errorText: {
    textAlign: 'center',
    fontSize: 12,
    color: Colors.red,
    fontFamily: 'Inter_400Regular',
  },
})
