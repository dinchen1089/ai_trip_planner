
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  Linking,
  Platform,
  TextInput,
  Alert
} from 'react-native';
import { useState } from 'react';

import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { getActivityIcon, getActivityColor } from '../utils/activityIcon.helper';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useThemeStore } from '../theme/useThemeStore';
import { RootStackParamList, ThemeColors } from '../types/types';


export const ActivityDetailsScreen = () => {

  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'ActivityDetails'>>();
  const { colors } = useThemeStore();
  const { activity, currency, dayIndex, activityIndex, onSave } = route.params;
    // Local state for editing cost
  const [isEditing, setIsEditing] = useState(false);
  const [costValue, setCostValue] = useState(activity.costEstimate.toString());
  const [displayCost, setDisplayCost] = useState(activity.costEstimate);

  const handleOpenMaps = () => {
    const query = encodeURIComponent(`${activity.title} ${activity.location}`);
    const url = Platform.select({
      ios: `maps:0,0?q=${query}`,
      android: `geo:0,0?q=${query}`,
    });
    
    Linking.openURL(url || `https://www.google.com/maps/search/?api=1&query=${query}`);
  };
    const handleSaveCost = () => {
    const newCost = parseFloat(costValue);
    if (isNaN(newCost) || newCost < 0) {
      Alert.alert("Invalid Amount", "Please enter a valid cost.");
      return;
    }

    // Call callback to update parent state
    if (onSave) {
      onSave(newCost, dayIndex, activityIndex);
    }
    
    setDisplayCost(newCost);
    setIsEditing(false);
  };

  const themeColor = getActivityColor(activity.type);
  const styles = getStyles(colors, themeColor);
  

  return (
    <View style={styles.container}>
      {/* Header Image Placeholder */}
      <View style={styles.headerImageContainer}>
        <Ionicons name={getActivityIcon(activity.type)} size={80} color="#FFF" style={{opacity: 0.9}} />
      </View>

      <TouchableOpacity 
        style={styles.closeBtn} 
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="close" size={24} color="#000" />
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.delay(100).duration(400)}>
          {/* Title Block */}
          <Text style={styles.typeLabel}>{activity.type}</Text>
          <Text style={styles.title}>{activity.title}</Text>
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={16} color={colors.textSecondary} />
              <Text style={styles.metaText}>{activity.startTime} ({activity.duration})</Text>
            </View>
            <View style={[styles.metaItem, isEditing && styles.metaItemEditing]}>
              <Ionicons name="wallet-outline" size={16} color={colors.textSecondary} />
              <Text style={styles.metaText}>{currency} {activity.costEstimate}</Text>
                            {isEditing ? (
                <View style={styles.editContainer}>
                  <Text style={styles.currencyPrefix}>{currency}</Text>
                  <TextInput
                    style={styles.costInput}
                    value={costValue}
                    onChangeText={setCostValue}
                    keyboardType="numeric"
                    autoFocus
                  />
                  <TouchableOpacity onPress={handleSaveCost} style={styles.iconBtn}>
                    <Ionicons name="checkmark" size={20} color={colors.success} />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setIsEditing(false)} style={styles.iconBtn}>
                    <Ionicons name="close" size={20} color={colors.error} />
                  </TouchableOpacity>
                </View>
              ) : (
                <>
                  <Text style={styles.metaText}>{currency} {displayCost}</Text>
                  <TouchableOpacity onPress={() => setIsEditing(true)} style={styles.editIcon}>
                    <Ionicons name="pencil" size={16} color={colors.primary} />
                  </TouchableOpacity>
                </>
              )}
            </View>
          </View>

          <View style={styles.divider} />

          {/* Description */}
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.description}>{activity.description}</Text>

          {/* Location */}
          <View style={styles.locationContainer}>
            <Ionicons name="location" size={20} color={colors.primary} />
            <Text style={styles.locationText}>{activity.location}</Text>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Footer Actions */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.mapButton} onPress={handleOpenMaps}>
          <Ionicons name="map" size={20} color="#FFF" />
          <Text style={styles.mapButtonText}>Get Directions</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const getStyles = (colors: ThemeColors, themeColor: string) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerImageContainer: {
    height: 250,
    backgroundColor: themeColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeBtn: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderRadius: 20,
    padding: 8,
    zIndex: 10,
  },
  content: {
    padding: 24,
    paddingBottom: 100,
    marginTop: -20,
    backgroundColor: colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    minHeight: 500,
  },
  typeLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: themeColor,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 16,
    lineHeight: 34,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
    flexWrap: 'wrap',

  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.surfaceHighlight,
    paddingHorizontal: 10,
    paddingVertical: 6,
      minHeight: 36,
  },
  metaItemEditing: {
    borderColor: colors.primary,
    borderWidth: 1,
    paddingVertical: 4,
  },

  metaText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
  },
   editContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currencyPrefix: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginRight: 4,
  },
  costInput: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    minWidth: 50,
    padding: 0,
    margin: 0,
    borderBottomWidth: 1,
    borderBottomColor: colors.primary,
  },
    iconBtn: {
    marginLeft: 8,
    padding: 4,
  },
  editIcon: {
    marginLeft: 4,
    padding: 2,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: colors.textSecondary,
    lineHeight: 26,
    marginBottom: 32,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  locationText: {
    fontSize: 15,
    color: colors.text,
    flex: 1,
    fontWeight: '500',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingBottom: 34,
  },
  mapButton: {
    backgroundColor: themeColor,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
    shadowColor: themeColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  mapButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
