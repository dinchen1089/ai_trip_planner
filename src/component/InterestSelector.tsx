import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'
import Animated, { FadeInDown } from 'react-native-reanimated'
import type { ThemeColors } from '../types/types'
import { useThemeStore } from '../theme/useThemeStore'
import { INTEREST_OPTIONS } from '../constant/constants'

interface InterestOptionsProps {
  interestOptions: readonly string[],
  toggleInterest: (interest: string) => void,
  interests: string[],
}
const InterestSelector: React.FC<InterestOptionsProps> = ({
  interestOptions,
  toggleInterest,
  interests,
}) => {
  const { colors, } = useThemeStore();
  const styles = getStyles(colors);
  return (
    <Animated.View entering={FadeInDown.delay(500).duration(500)} style={styles.section}>
      <Text style={styles.sectionTitle}>What are you into?</Text>
      <View style={styles.chipContainer}>
        {interestOptions.map((interest) => (
          <TouchableOpacity
            key={interest}
            onPress={() => toggleInterest(interest)}
            style={[
              styles.chip,
              interests.includes(interest) && styles.chipActive
            ]}
          >
            <Text style={[
              styles.chipText,
              interests.includes(interest) && styles.chipTextActive
            ]}>{interest}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </Animated.View>
  )
}

export default InterestSelector

const getStyles = (colors: ThemeColors) => StyleSheet.create({

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
  section: {
    marginBottom: 32,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  chipActive: {
    backgroundColor: colors.text,
    borderColor: colors.text,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  chipTextActive: {
    color: colors.background,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    backgroundColor: 'transparent',
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 16,
  },
}); 