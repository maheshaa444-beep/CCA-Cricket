import React, { forwardRef, useState } from 'react'
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native'
import { Eye, EyeOff } from 'lucide-react-native'
import { Colors, Spacing } from '../../theme'

interface InputProps {
  label: string
  error?: string
  showToggle?: boolean
  icon?: React.ReactNode
  containerStyle?: object
  inputStyle?: object
  labelStyle?: object
  placeholder?: string
  value?: string
  onChangeText?: (text: string) => void
  secureTextEntry?: boolean
  onFocus?: () => void
  onBlur?: () => void
  keyboardType?:
    | 'default'
    | 'email-address'
    | 'numeric'
    | 'phone-pad'
    | 'number-pad'
    | 'decimal-pad'
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters'
  autoCompleteType?: string
  editable?: boolean
  maxLength?: number
  testID?: string
}

export const Input = forwardRef<any, InputProps>(
  (
    {
      label,
      error,
      secureTextEntry = false,
      showToggle = false,
      icon,
      containerStyle,
      inputStyle,
      labelStyle,
      ...rest
    },
    ref,
  ) => {
    const [showPassword, setShowPassword] = useState(false)
    const [focused, setFocused] = useState(false)

    const isSecure = secureTextEntry && !showPassword

    return (
      <View style={[styles.container, containerStyle]}>
        <Text style={[styles.label, labelStyle]}>{label}</Text>
        <View
          style={[
            styles.inputWrapper,
            focused && styles.inputWrapperFocused,
            error && styles.inputWrapperError,
          ]}
        >
          {icon && <View style={styles.icon}>{icon}</View>}
          <TextInput
            ref={ref}
            secureTextEntry={isSecure}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            style={[
              styles.input,
              icon ? styles.inputWithIcon : undefined,
              isSecure ? styles.inputSecure : undefined,
              inputStyle,
            ]}
            autoCapitalize="none"
            autoCorrect={false}
            {...rest}
          />
          {showToggle && secureTextEntry && (
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.toggle}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              {showPassword ? (
                <Eye size={20} color={Colors.gray[500]} />
              ) : (
                <EyeOff size={20} color={Colors.gray[500]} />
              )}
            </TouchableOpacity>
          )}
        </View>
        {error && <Text style={styles.errorText}>{error}</Text>}
      </View>
    )
  },
)

Input.displayName = 'Input'

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: Spacing.xs,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.gray[800],
    fontFamily: 'Inter_600SemiBold',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.gray[300],
    borderRadius: 10,
    paddingHorizontal: Spacing.md,
    height: 52,
    gap: Spacing.sm,
  },
  inputWrapperFocused: {
    borderColor: Colors.red,
    borderWidth: 2,
    shadowColor: Colors.red,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  inputWrapperError: {
    borderColor: Colors.red,
    borderWidth: 2,
  },
  icon: {
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: Colors.gray[900],
  },
  inputWithIcon: {
    paddingLeft: 0,
  },
  inputSecure: {
    paddingRight: 0,
  },
  toggle: {
    padding: Spacing.xs,
  },
  errorText: {
    fontSize: 12,
    color: Colors.red,
    fontFamily: 'Inter_400Regular',
  },
})
