
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  ScrollView, 
  StyleSheet, 
  Alert,
  ActivityIndicator
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemeStore } from '../theme/useThemeStore';
import { generateItinerary } from '../services/api';
import type { RootStackParamList, ThemeColors } from '../types/types';
import EvilIcons from '@react-native-vector-icons/evil-icons';
import { MOCK_TRIP_PLAN } from '../constant/sampledata';
import SelectBudget from '../component/SelectBudget';
import { Budget, BUDGET_OPTIONS, INTEREST_OPTIONS, TRAVEL_GROUP_OPTIONS, TravelGroup } from '../constant/constants';
import Duration from '../component/Duration';
import TravelGroupSelector from '../component/TravelGroupSelector';
import InterestSelector from '../component/InterestSelector';
import DestinationLocation from '../component/DestinationLocation';
import Ionicons from '@react-native-vector-icons/ionicons';


export const HomeScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { colors, toggleTheme, mode } = useThemeStore();
  
  const [destination, setDestination] = useState('');
  const [nights, setNights] = useState(3);
  const [budget, setBudget] = useState<Budget>("Standard");
  const [groupSize, setGroupSize] = useState<TravelGroup>("Couple");
  const [interests, setInterests] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const toggleInterest = (interest: string) => {
    setInterests(prev => 
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  const handleSearch = async () => {
    if (!destination.trim()) {
      Alert.alert("Missing Destination", "Please enter a destination to continue.");
      return;
    }
      if (destination.trim().toLowerCase() === 'test') {
      navigation.navigate('Result', { plan: MOCK_TRIP_PLAN });
      return;
    }
    setLoading(true);
    try {
      const plan = await generateItinerary(
        destination,
        nights,
        budget,
        'Balanced',
        groupSize,
        interests
      );
      navigation.navigate('Result', { plan });
    } catch (error) {
      Alert.alert("Error", "Failed to plan trip. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const styles = getStyles(colors);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Where to?</Text>
          <Text style={styles.subtitle}>Plan your perfect getaway.</Text>
        </View>
        <TouchableOpacity onPress={toggleTheme} style={styles.themeBtn}>
          <Ionicons name={mode === 'dark' ? 'moon' : 'sunny'} size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <DestinationLocation destination={destination} setDestination={setDestination}/>
        <Duration nights={nights} setNights={setNights}/>
        <SelectBudget budgetTypes={BUDGET_OPTIONS} budget={budget} setBudget={setBudget}/>
        <TravelGroupSelector travelGroupOptions={TRAVEL_GROUP_OPTIONS} setGroupSize={setGroupSize} groupSize={groupSize}/>
        <InterestSelector  interests={interests} toggleInterest={toggleInterest} interestOptions={INTEREST_OPTIONS}/>
      </ScrollView>

      {/* Floating Action Button */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.fab} 
          onPress={handleSearch}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <>
              <EvilIcons name="search" size={24} color="#FFF" />
              <Text style={styles.fabText}>Search</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const getStyles = (colors: ThemeColors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.text,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: 4,
  },
  themeBtn: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: colors.surfaceHighlight,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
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
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  stepperBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceHighlight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepperBar: {
    flex: 1,
    height: 6,
    backgroundColor: colors.surfaceHighlight,
    borderRadius: 3,
    overflow: 'hidden',
  },
  stepperFill: {
    height: '100%',
    backgroundColor: colors.primary,
  },
  section: {
    marginBottom: 32,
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
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 16,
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
  fab: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 20,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  fabText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 8,
  },
}); 
    
