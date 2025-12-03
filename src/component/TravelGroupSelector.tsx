import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import Animated, { FadeInDown } from 'react-native-reanimated'
import type { ThemeColors } from '../types/types'
import { useThemeStore, } from '../theme/useThemeStore'
import { TravelGroup, TravelGroupOption } from '../constant/constants'

interface TravelGroupSelectorProps {
    setGroupSize: (group: TravelGroup) => void,
    groupSize: TravelGroup,
    travelGroupOptions:readonly TravelGroupOption[]
}
const TravelGroupSelector: React.FC<TravelGroupSelectorProps> = ({ setGroupSize, groupSize,travelGroupOptions }) => {
    const { colors, } = useThemeStore();
    const styles = getStyles(colors);
    return (
        <Animated.View entering={FadeInDown.delay(400).duration(500)} style={styles.section}>
            <Text style={styles.sectionTitle}>Who’s joining you on this trip?</Text>
              <View style={styles.grid}>
            {travelGroupOptions.map((item) => (
                <TouchableOpacity
                    key={item.key}
                    onPress={() => setGroupSize(item.key)}
                    style={[
                        styles.gridItem,
                        groupSize === item.key && styles.gridItemActive,
                    ]}
                >
                    <Text style={styles.gridIcon}>{item.icon}</Text>
                    <Text
                        style={[
                            styles.gridLabel,
                            groupSize === item.key && styles.gridLabelActive,
                        ]}
                    >
                        {item.label}
                    </Text>
                </TouchableOpacity>
            ))}
            </View>
        </Animated.View>
    )
}

export default TravelGroupSelector

const getStyles = (colors: ThemeColors) => StyleSheet.create({
   
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.text,
    },
    section: {
        marginBottom: 32,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        marginTop: 16,
    },
    gridItem: {
        width: '48%',
        backgroundColor: colors.surface,
        padding: 16,
        borderRadius: 20,
        borderWidth: 2,
        borderColor: colors.surface,
        alignItems: 'flex-start',
    },
    gridItemActive: {
        borderColor: colors.text,
        backgroundColor: colors.surfaceHighlight,
    },
    gridIcon: {
        fontSize: 24,
        marginBottom: 8,
    },
    gridLabel: {
        fontSize: 14,
        fontWeight: '700',
        color: colors.textSecondary,
    },
    gridLabelActive: {
        color: colors.text,
    },
    
});
