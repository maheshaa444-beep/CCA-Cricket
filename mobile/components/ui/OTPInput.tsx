import React, {
  forwardRef,
  useState,
  useRef,
  useEffect,
  useImperativeHandle,
} from 'react'
import { StyleSheet, View, TextInput, Platform, Keyboard } from 'react-native'
import type { Ref } from 'react'
import { Colors, Spacing, Typography } from '../../theme'

export interface OTPInputProps {
  length?: number
  value?: string
  onChangeText?: (text: string) => void
  onComplete?: (code: string) => void
  autoFocus?: boolean
  disabled?: boolean
  error?: boolean
  testID?: string
  containerStyle?: object
}

export interface OTPInputRef {
  focus: () => void
  blur: () => void
  clear: () => void
}

type OTPTextInputRef = {
  focus: () => void
  blur: () => void
} | null

const OTPInput = forwardRef<OTPInputRef, OTPInputProps>(
  (
    {
      length = 6,
      value = '',
      onChangeText,
      onComplete,
      autoFocus = false,
      disabled = false,
      error = false,
      testID,
      containerStyle,
    },
    ref,
  ) => {
    const [values, setValues] = useState<string[]>(Array(length).fill(''))
    const [focusedIndex, setFocusedIndex] = useState<number | null>(null)
    const inputRefs = useRef<OTPTextInputRef[]>(Array(length + 1).fill(null))

    useEffect(() => {
      const newValues = value.split('').slice(0, length)
      while (newValues.length < length) newValues.push('')
      setValues(newValues)
    }, [value, length])

    useEffect(() => {
      if (autoFocus && focusedIndex === null) {
        setTimeout(() => {
          inputRefs.current[0]?.focus()
        }, 100)
      }
    }, [autoFocus, focusedIndex, length])

    useImperativeHandle(ref, () => ({
      focus: () => {
        const idx = values.findIndex((v) => v === '') ?? 0
        inputRefs.current[idx]?.focus()
      },
      blur: () => {
        inputRefs.current.forEach((input) => input?.blur())
        Keyboard.dismiss()
      },
      clear: () => {
        setValues(Array(length).fill(''))
        onChangeText?.('')
        inputRefs.current[0]?.focus()
      },
    }))

    const handleChangeText = (index: number, text: string) => {
      if (text.length > 1) {
        const chars = text.split('')
        const newValues = [...values]
        for (let i = 0; i < chars.length && index + i < length; i++) {
          newValues[index + i] = chars[i]
        }
        setValues(newValues)
        const joined = newValues.join('')
        onChangeText?.(joined)
        if (joined.length === length) {
          onComplete?.(joined)
        } else {
          const nextEmpty = newValues.findIndex((v, i) => v === '' && i > index)
          const focusIndex =
            nextEmpty !== -1 ? nextEmpty : index + chars.length - 1
          if (focusIndex < length) {
            setTimeout(() => inputRefs.current[focusIndex]?.focus(), 50)
          }
        }
      } else {
        const newValues = [...values]
        newValues[index] = text
        setValues(newValues)
        const joined = newValues.join('')
        onChangeText?.(joined)
        if (text && index < length - 1) {
          setTimeout(() => inputRefs.current[index + 1]?.focus(), 50)
        } else if (!text && index > 0) {
          setTimeout(() => inputRefs.current[index - 1]?.focus(), 50)
        }
        if (joined.length === length) {
          onComplete?.(joined)
        }
      }
    }

    const handleKeyPress = (index: number, key: string) => {
      if (key === 'Backspace' && !values[index] && index > 0) {
        setTimeout(() => inputRefs.current[index - 1]?.focus(), 50)
      }
    }

    const handlePaste = (e: {
      preventDefault: () => void
      nativeEvent?: { text?: string }
    }) => {
      e.preventDefault()
      const pastedText = e.nativeEvent?.text || ''
      const numericText = pastedText.replace(/\D/g, '').slice(0, length)
      if (numericText.length > 0) {
        handleChangeText(0, numericText)
      }
    }

    return (
      <View style={[styles.container, containerStyle]}>
        {Array.from({ length }, (_, i) => (
          <TextInput
            key={i}
            ref={(el) => {
              inputRefs.current[i] = el
            }}
            autoComplete="one-time-code"
            style={[
              styles.box,
              focusedIndex === i && styles.boxFocused,
              error && styles.boxError,
              disabled && styles.boxDisabled,
              i === length - 1 && styles.boxLast,
            ]}
            value={values[i]}
            onChangeText={(text) => handleChangeText(i, text)}
            onFocus={() => setFocusedIndex(i)}
            onBlur={() => setFocusedIndex(null)}
            onKeyPress={(e) => handleKeyPress(i, e.nativeEvent.key)}
            editable={!disabled}
            maxLength={1}
            keyboardType="number-pad"
            textAlign="center"
            caretHidden={Platform.OS === 'android'}
            selectionColor={Colors.red}
            testID={testID ? `${testID}-${i}` : undefined}
            accessibilityLabel={`OTP digit ${i + 1}`}
            accessibilityValue={{ text: values[i] || 'empty' }}
          />
        ))}
      </View>
    )
  },
)

OTPInput.displayName = 'OTPInput'

export { OTPInput }

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.sm,
    alignItems: 'center',
  },
  box: {
    width: 52,
    height: 56,
    backgroundColor: Colors.white,
    borderWidth: 2,
    borderRadius: 12,
    borderColor: Colors.gray[300],
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 24,
    color: Colors.black,
    textAlign: 'center',
    textAlignVertical: 'center',
    includeFontPadding: false,
  },
  boxFocused: {
    borderColor: Colors.red,
    borderWidth: 3,
    shadowColor: Colors.red,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  boxError: {
    borderColor: Colors.amber,
  },
  boxDisabled: {
    backgroundColor: Colors.gray[100],
    borderColor: Colors.gray[300],
    color: Colors.gray[500],
  },
  boxLast: {
    marginRight: 0,
  },
})
