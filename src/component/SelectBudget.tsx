import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'
import Animated, { FadeInDown } from 'react-native-reanimated'
import type { ThemeColors } from '../types/types'
import { useThemeStore } from '../theme/useThemeStore'
import { Budget } from '../constant/constants'

interface BudgetProps {
    budgetTypes: readonly Budget[],
    setBudget: (budget: Budget) => void,
    budget: string,
}

const SelectBudget: React.FC<BudgetProps> = ({ budgetTypes, setBudget, budget }) => {

    const { colors, } = useThemeStore();
    const styles = getStyles(colors);

    return (
        <Animated.View entering={FadeInDown.delay(300).duration(500)} style={styles.section}>
            <Text style={styles.sectionTitle}>Select your budget</Text>
            <View style={styles.segmentContainer}>
                {budgetTypes.map((b) => (
                    <TouchableOpacity
                        key={b}
                        onPress={() => setBudget(b)}
                        style={[
                            styles.segmentBtn,
                            budget === b && styles.segmentBtnActive
                        ]}
                    >
                        <Text style={[
                            styles.segmentText,
                            budget === b && styles.segmentTextActive
                        ]}>{b}</Text>
                    </TouchableOpacity>
                ))}
            </View>
        </Animated.View>
    )
}

const getStyles = (colors: ThemeColors) => StyleSheet.create({

    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.text,
    },
    section: {
        marginBottom: 32,
        backgroundColor: colors.surface,
        padding:20

    },
    segmentContainer: {
        flexDirection: 'row',
        backgroundColor: colors.surfaceHighlight,
        borderRadius: 16,
        padding: 4,
        marginTop: 16,
    },
    segmentBtn: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: 'center',
    },
    segmentBtnActive: {
        backgroundColor: colors.surface,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    segmentText: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textSecondary,
    },
    segmentTextActive: {
        color: colors.text,
    }
});
export default SelectBudget