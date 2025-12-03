import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Animated, { FadeInDown } from 'react-native-reanimated'
import type { ThemeColors } from '../types/types'
import { useThemeStore } from '../theme/useThemeStore'
import Slider from '@react-native-community/slider'

interface DurationProps {
    nights: number,
    setNights: (value: number) => void
}

const Duration: React.FC<DurationProps> = ({ nights, setNights }) => {
    const { colors } = useThemeStore();
    const styles = getStyles(colors);
    return (
        <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.card}>
            <View style={styles.rowBetween}>
                <Text style={styles.sectionTitle}>Trip Length</Text>
                <Text style={styles.highlightText}>{nights} Nights</Text>
            </View>
            <Slider
                style={styles.slider}
                minimumValue={1}
                maximumValue={30}
                minimumTrackTintColor={colors.primary}
                maximumTrackTintColor={colors.surfaceHighlight}
                step={1}
                value={nights}
                onValueChange={(value: number) => setNights(value)}
                tapToSeek={true}
            />

        </Animated.View>

    )
}

export default Duration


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
    slider: {
        width: '100%',
        height: 40,
    },
    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.text,
    },
    highlightText: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.primary,
    },

}); 