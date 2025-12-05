
import Ionicons from '@react-native-vector-icons/ionicons';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { DEFAULT_MODELS, useSettingsStore } from '../stores/useSettingStore';
import { useThemeStore } from '../theme/useThemeStore';
import type { ThemeColors } from '../types/types';

interface SelectModelProps {
    isSettingsVisible: boolean
    setIsSettingsVisible: (showSettings: boolean) => void
}

const SelectModel: React.FC<SelectModelProps> = ({ isSettingsVisible, setIsSettingsVisible }) => {

    const [showModelDropdown, setShowModelDropdown] = useState(false);
    const [inputCustomModel, setInputCustomModel] = useState('');
    const [inputApiKey, setInputApiKey] = useState('');
    
    const { colors, } = useThemeStore();
    const styles = getStyles(colors);

    const {
        apiKey,
        selectedModel,
        customModels,
        loadSettings,
        setApiKey,
        deleteApiKey,
        setSelectedModel,
        addCustomModel
    } = useSettingsStore();
    const allModels = [...DEFAULT_MODELS, ...customModels];

    useEffect(() => {
        loadSettings();
    }, []);

    useEffect(() => {
        
        if (apiKey) {
            setInputApiKey(apiKey);
        }
    }, [apiKey])

    const handleAddCustomModel = async () => {
        if (!inputCustomModel.trim()) return;
        await addCustomModel(inputCustomModel.trim());
        setInputCustomModel('');
    };

    const handleDeleteApiKey = async () => {
        Alert.alert(
            "Delete API Key",
            "Are you sure you want to remove your API Key?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: async () => {
                        await deleteApiKey();
                        setInputApiKey('');
                    }
                }
            ]
        );
    };

    const handleSaveApiKey = async () => {
        if (!inputApiKey.trim()) {
            Alert.alert("Invalid Key", "Please enter a valid API key.");
            return;
        }
        await setApiKey(inputApiKey.trim());
        Alert.alert("Saved", "API Key has been saved successfully.");
    };

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={isSettingsVisible}
            onRequestClose={() => setIsSettingsVisible(false)}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Settings</Text>
                        <TouchableOpacity onPress={() => setIsSettingsVisible(false)}>
                            <Ionicons name="close" size={24} color={colors.text} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        {/* API Key Section */}
                        <Text style={styles.modalSectionLabel}>API Configuration</Text>
                        <View style={styles.modalCard}>
                            <Text style={styles.modalLabel}>OPEN AI API Key</Text>
                            <View style={styles.modalInputRow}>
                                <TextInput
                                    style={styles.modalInput}
                                    placeholder="Enter your API Key"
                                    placeholderTextColor={colors.textSecondary}
                                    value={inputApiKey}
                                    onChangeText={setInputApiKey}
                                    secureTextEntry
                                />
                                {apiKey ? (
                                    <TouchableOpacity onPress={handleDeleteApiKey} style={styles.iconAction}>
                                        <Ionicons name="trash-outline" size={20} color={colors.error} />
                                    </TouchableOpacity>
                                ) : null}
                            </View>
                            <TouchableOpacity
                                style={[styles.modalButton, { backgroundColor: colors.primary }]}
                                onPress={handleSaveApiKey}
                            >
                                <Text style={styles.modalButtonText}>Save Key</Text>
                            </TouchableOpacity>
                            <Text style={styles.helpText}>
                                Your key is stored locally on this device.
                            </Text>
                        </View>

                        {/* Model Selection Section */}
                        <Text style={styles.modalSectionLabel}>Model Selection</Text>
                        <View style={styles.modalCard}>
                            <Text style={styles.modalLabel}>Selected Model</Text>
                            <TouchableOpacity
                                style={styles.dropdownBtn}
                                onPress={() => setShowModelDropdown(!showModelDropdown)}
                            >
                                <Text style={{ color: colors.text, fontWeight: '600' }}>{selectedModel}</Text>
                                <Ionicons name={showModelDropdown ? "chevron-up" : "chevron-down"} size={20} color={colors.textSecondary} />
                            </TouchableOpacity>

                            {showModelDropdown && (
                                <View style={styles.dropdownList}>
                                    {allModels.map(m => (
                                        <TouchableOpacity
                                            key={m}
                                            style={[styles.dropdownItem, m === selectedModel && styles.dropdownItemActive]}
                                            onPress={() => {
                                                setSelectedModel(m);
                                                setShowModelDropdown(false);
                                            }}
                                        >
                                            <Text style={[styles.dropdownItemText, m === selectedModel && { color: colors.primary }]}>{m}</Text>
                                            {m === selectedModel && <Ionicons name="checkmark" size={16} color={colors.primary} />}
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            )}

                            <View style={styles.divider} />

                            <Text style={styles.modalLabel}>Add Custom Model</Text>
                            <View style={styles.modalInputRow}>
                                <TextInput
                                    style={styles.modalInput}
                                    placeholder="e.g. "
                                    placeholderTextColor={colors.textSecondary}
                                    value={inputCustomModel}
                                    onChangeText={setInputCustomModel}
                                />
                                <TouchableOpacity onPress={handleAddCustomModel} style={styles.iconAction}>
                                    <Ionicons name="add-circle-outline" size={24} color={colors.primary} />
                                </TouchableOpacity>
                            </View>
                        </View>

                    </ScrollView>
                </View>
            </View>
        </Modal>
    )
}

const getStyles = (colors: ThemeColors) => StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: colors.background,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        maxHeight: '90%',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: '800',
        color: colors.text,
    },
    modalSectionLabel: {
        fontSize: 14,
        fontWeight: '700',
        color: colors.primary,
        textTransform: 'uppercase',
        marginBottom: 12,
        marginTop: 12,
    },
    modalCard: {
        backgroundColor: colors.surface,
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.border,
        marginBottom: 16,
    },
    modalLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text,
        marginBottom: 8,
    },
    modalInputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surfaceHighlight,
        borderRadius: 12,
        paddingHorizontal: 12,
        marginBottom: 12,
    },
    modalInput: {
        flex: 1,
        paddingVertical: 12,
        color: colors.text,
        fontSize: 16,
    },
    iconAction: {
        padding: 8,
    },
    modalButton: {
        borderRadius: 12,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 8,
    },
    modalButtonText: {
        color: '#FFF',
        fontWeight: '700',
        fontSize: 16,
    },
    helpText: {
        fontSize: 12,
        color: colors.textSecondary,
        marginTop: 12,
        textAlign: 'center',
    },
    dropdownBtn: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: colors.surfaceHighlight,
        padding: 12,
        borderRadius: 12,
    },
    dropdownList: {
        marginTop: 8,
        backgroundColor: colors.surfaceHighlight,
        borderRadius: 12,
        padding: 4,
    },
    dropdownItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 12,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    dropdownItemActive: {
        backgroundColor: colors.surface,
    },
    dropdownItemText: {
        color: colors.text,
        fontSize: 14,
    },
    divider: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: 16,
    },

});

export default SelectModel;