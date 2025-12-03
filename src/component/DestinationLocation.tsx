import { StyleSheet, Text, View, TextInput } from 'react-native'
import React from 'react'
import Animated, { FadeInDown } from 'react-native-reanimated'
import type { ThemeColors } from '../types/types'
import { useThemeStore } from '../theme/useThemeStore'
import EvilIcons from '@react-native-vector-icons/evil-icons'

interface DestinationProps {
    destination: string,
    setDestination: (destination: string) => void
}

const DestinationLocation: React.FC<DestinationProps> = ({ destination, setDestination }) => {
    const { colors } = useThemeStore();
    const styles = getStyles(colors);
    return (
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.card}>
            <Text style={styles.label}>LOCATION</Text>
            <View style={styles.inputRow}>
                {/* <Icon name="map-marker" size={20} color={colors.textSecondary} /> */}
                <EvilIcons name="location" color={colors.textSecondary}  size={20} />
                <TextInput
                    style={styles.input}
                    placeholder="Enter a city, state, or country…"
                    placeholderTextColor={colors.textSecondary}
                    value={destination}
                    onChangeText={setDestination}
                />
            </View>
        </Animated.View>
    )
}

export default DestinationLocation

const getStyles = (colors: ThemeColors) => StyleSheet.create({

    card: {
        backgroundColor: colors.surface,
        borderRadius: 24,
        padding: 20,
        marginBottom: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3,
    },
    label: {
        fontSize: 12,
        fontWeight: '700',
        color: colors.textSecondary,
        marginBottom: 12,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surfaceHighlight,
        borderRadius: 16,
        paddingHorizontal: 16,
        height: 56,
    },
    input: {
        flex: 1,
        marginLeft: 12,
        fontSize: 18,
        fontWeight: '600',
        color: colors.text,
    },

});
