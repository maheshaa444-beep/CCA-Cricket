import React, { forwardRef, useState } from 'react'
import {
  StyleSheet,
  TextInput,
  Text,
  View,
  TouchableOpacity,
  Platform,
} from 'react-native'
import { Eye, EyeOff } from 'lucide-react-native'
import { Colors, Spacing, Typography } from '../../theme'

export interface InputProps {
  label?: string
  placeholder?: string
  value?: string
  onChangeText?: (text: string) => void
  onBlur?: () => void
  error?: string
  secureTextEntry?: boolean
  toggleSecureTextEntry?: boolean
  disabled?: boolean
  required?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  keyboardType?:
    | 'default'
    | 'email-address'
    | 'numeric'
    | 'phone-pad'
    | 'number-pad'
    | 'decimal-pad'
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters'
  autoComplete?:
    | 'off'
    | 'email'
    | 'password'
    | 'new-password'
    | 'one-time-code'
    | 'username'
    | 'tel'
    | 'street-address'
    | 'postal-code'
    | 'cc-number'
    | 'cc-exp'
    | 'cc-csc'
    | 'name'
    | 'given-name'
    | 'family-name'
  maxLength?: number
  multiline?: boolean
  numberOfLines?: number
  testID?: string
  style?: object
  containerStyle?: object
}

const Input = forwardRef<TextInput, InputProps>(
  (
    {
      label,
      placeholder,
      value,
      onChangeText,
      onBlur,
      error,
      secureTextEntry = false,
      toggleSecureTextEntry = false,
      disabled = false,
      required = false,
      leftIcon,
      rightIcon,
      keyboardType = 'default',
      autoCapitalize = 'sentences',
      autoComplete,
      maxLength,
      multiline = false,
      numberOfLines,
      testID,
      style,
      containerStyle,
    },
    ref,
  ) => {
    const [isSecure, setIsSecure] = useState(secureTextEntry)
    const [focused, setFocused] = useState(false)

    const handleToggleSecure = () => {
      setIsSecure(!isSecure)
    }

    const borderColor = error
      ? Colors.amber
      : focused
        ? Colors.red
        : disabled
          ? Colors.gray[300]
          : Colors.gray[400]

    return (
      <View style={[styles.container, containerStyle]}>
        {label && (
          <Text
            style={[
              styles.label,
              required && styles.labelRequired,
              error && styles.labelError,
            ]}
          >
            {label}
            {required && <Text style={styles.requiredMarker}> *</Text>}
          </Text>
        )}
        <View style={styles.inputWrapper}>
          {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
          <TextInput
            ref={ref as any}
            style={[
              styles.input,
              multiline && styles.inputMultiline,
              multiline && styles.inputWrapperMultiline,
              style,
            ]}
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
            onFocus={() => setFocused(true)}
            onBlur={() => {
              setFocused(false)
              onBlur?.()
            }}
            secureTextEntry={isSecure}
            editable={!disabled}
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
            autoComplete={autoComplete}
            maxLength={maxLength}
            multiline={multiline}
            numberOfLines={numberOfLines}
            testID={testID}
            placeholderTextColor={Colors.gray[500]}
            selectionColor={Colors.red}
            caretHidden={false}
            autoCorrect={false}
            spellCheck={false}
          />
          {toggleSecureTextEntry && (
            <TouchableOpacity
              style={styles.toggleButton}
              onPress={handleToggleSecure}
              accessibilityLabel={isSecure ? 'Show password' : 'Hide password'}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              {isSecure ? (
                <EyeOff size={20} color={Colors.gray[500]} />
              ) : (
                <Eye size={20} color={Colors.gray[500]} />
              )}
            </TouchableOpacity>
          )}
          {rightIcon && !toggleSecureTextEntry && (
            <View style={styles.iconRight}>{rightIcon}</View>
          )}
        </View>
        {error && <Text style={styles.errorText}>{error}</Text>}
        {maxLength && value && (
          <Text style={styles.counterText}>
            {value.length}/{maxLength}
          </Text>
        )}
      </View>
    )
  },
)

Input.displayName = 'Input'

export { Input }

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: Spacing.xs,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderRadius: 8,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    gap: Spacing.sm,
  },
  inputWrapperMultiline: {
    alignItems: 'flex-start',
  },
  input: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    color: Colors.black,
    paddingVertical: Spacing.xs,
    minHeight: 48,
  },
  inputMultiline: {
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.sm,
    textAlignVertical: 'top',
  },
  inputContent: {
    flex: 1,
  },
  iconLeft: {
    paddingRight: Spacing.xs,
  },
  iconRight: {
    paddingLeft: Spacing.xs,
  },
  toggleButton: {
    padding: Spacing.xs,
  },
  label: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: Colors.grey,
    marginBottom: Spacing.xs,
  },
  labelRequired: {
    color: Colors.red,
  },
  labelError: {
    color: Colors.amber,
  },
  requiredMarker: {
    color: Colors.red,
  },
  errorText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: Colors.amber,
    marginTop: Spacing.xs,
  },
  counterText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    color: Colors.gray[500],
    textAlign: 'right',
    marginTop: Spacing.xs,
  },
})
