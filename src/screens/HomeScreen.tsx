
import EvilIcons from '@react-native-vector-icons/evil-icons';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import DestinationLocation from '../component/DestinationLocation';
import Duration from '../component/Duration';
import InterestSelector from '../component/InterestSelector';
import SelectBudget from '../component/SelectBudget';
import SelectModel from '../component/SelectModel';
import { SkeletonLoader } from '../component/Skeleton';
import TravelGroupSelector from '../component/TravelGroupSelector';
import { Budget, BUDGET_OPTIONS, INTEREST_OPTIONS, TRAVEL_GROUP_OPTIONS, TravelGroup } from '../constant/constants';
import { MOCK_TRIP_PLAN } from '../constant/sampledata';
import { generateItinerary } from '../services/api';
import { useThemeStore } from '../theme/useThemeStore';
import type { RootStackParamList, ThemeColors } from '../types/types';

export const HomeScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { colors, toggleTheme, mode } = useThemeStore();
  
  const [destination, setDestination] = useState('');
  const [nights, setNights] = useState(3);
  const [budget, setBudget] = useState<Budget>("Standard");
  const [groupSize, setGroupSize] = useState<TravelGroup>("Couple");
  const [interests, setInterests] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const [isSettingsVisible, setIsSettingsVisible] = useState(false);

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
      {loading && <SkeletonLoader/>}
        <View style={styles.header}>
        <View>
          <Text style={styles.title}>Where to?</Text>
          <Text style={styles.subtitle}>Plan your perfect getaway.</Text>
        </View>
        <View style={styles.headerBtns}>
            <TouchableOpacity onPress={() => setIsSettingsVisible(true)} style={styles.themeBtn}>
            <Ionicons name="settings-outline" size={24} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Wishlist')} style={styles.themeBtn}>
          <Ionicons name="heart-outline" size={24} color={colors.text} />
          </TouchableOpacity>
        <TouchableOpacity onPress={toggleTheme} style={styles.themeBtn}>
          <Ionicons name={mode === 'dark' ? 'moon' : 'sunny'} size={24} color={colors.text} />
        </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <DestinationLocation destination={destination} setDestination={setDestination}/>
        <Duration nights={nights} setNights={setNights}/>
        <SelectBudget budgetTypes={BUDGET_OPTIONS} budget={budget} setBudget={setBudget}/>
        <TravelGroupSelector travelGroupOptions={TRAVEL_GROUP_OPTIONS} setGroupSize={setGroupSize} groupSize={groupSize}/>
        <InterestSelector  interests={interests} toggleInterest={toggleInterest} interestOptions={INTEREST_OPTIONS}/>
      </ScrollView>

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
      <SelectModel isSettingsVisible={isSettingsVisible} setIsSettingsVisible={setIsSettingsVisible} />
    </View>
  );
};

const getStyles = (colors: ThemeColors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
   headerBtns: {
    flexDirection: 'row',
    gap: 8,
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
    
