
import React, { useEffect, useRef, useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  ScrollView, 
  StyleSheet, 
  Share,
  FlatList,
  Dimensions,
  Alert
} from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { EvilIcons } from "@react-native-vector-icons/evil-icons";

import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useThemeStore } from '../theme/useThemeStore';
import { Activity, RootStackParamList, ThemeColors, TripPlan } from '../types/types';
import Ionicons from '@react-native-vector-icons/ionicons';
import { getActivityColor, getActivityIcon } from '../utils/activityIcon.helper';
import { useWishList } from '../stores/useWishListStore';


const { width } = Dimensions.get('window');

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'activity', label: 'Activities' },
  { id: 'food', label: 'Food' },
  { id: 'accommodation', label: 'Stays' },
  { id: 'transport', label: 'Transport' },
];

export const ResultScreen = () => {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'Result'>>();
  const { colors } = useThemeStore();
  const { addToWishList, isTripSaved, loadWishList } = useWishList();

  const { plan } = route.params;

    // Use local state to allow modifications (e.g. cost editing)
  const [currentPlan, setCurrentPlan] = useState<TripPlan>(route.params.plan);
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [isSaved, setIsSaved] = useState(false);

  const activeDay = currentPlan.days[activeDayIndex] || currentPlan.days[0];

  useEffect(() => {
    // Initial load check
    loadWishList();
  }, []);

  useEffect(() => {
    // Check if this specific plan is already saved
    setIsSaved(isTripSaved(plan));
  }, [plan, isTripSaved, loadWishList]); 


  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out my trip to ${plan.destination}! It costs ${plan.currency} ${plan.totalCostEstimate}.`,
      });
    } catch (error) {
      console.log(error);
    }
  };

    // Function to handle cost updates from ActivityDetailsScreen
  const handleUpdateActivityCost = (newCost: number, dayIndex: number, activityIndex: number) => {
    const newPlan = { ...currentPlan };
    const newDays = [...newPlan.days];
    const targetDay = { ...newDays[dayIndex] };
    const newActivities = [...targetDay.activities];
    const targetActivity = { ...newActivities[activityIndex] };

    const oldCost = targetActivity.costEstimate;
    const diff = newCost - oldCost;

    targetActivity.costEstimate = newCost;
    newActivities[activityIndex] = targetActivity;
    targetDay.activities = newActivities;
    
    targetDay.dailyTotal = (targetDay.dailyTotal || 0) + diff;
    newDays[dayIndex] = targetDay;
    newPlan.days = newDays;

    newPlan.totalCostEstimate = (newPlan.totalCostEstimate || 0) + diff;

    setCurrentPlan(newPlan);
  };

  const handleSave = async () => {
    if (isSaved) {
      Alert.alert("Already Saved", "This trip is already in your wishlist.");
      return;
    }
    
    try {
      await addToWishList(plan);
      setIsSaved(true);
      Alert.alert("Success", "Trip saved to wishlist!");
    } catch (e) {
      Alert.alert("Error", "Could not save trip.");
    }
  };

  const filteredActivities = activeDay.activities.filter(activity => {
    if (selectedFilter === 'all') return true;
    return activity.type === selectedFilter;
  });



  const styles = getStyles(colors);
  const scrollRef = useRef<ScrollView>(null);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>{plan.destination}</Text>
          <Text style={styles.headerSubtitle}>
            {plan.days.length} Nights • {plan.currency} {plan.totalCostEstimate.toLocaleString()}
          </Text>
        </View>
                <View style={styles.actionBtns}>
           <TouchableOpacity onPress={handleSave} style={styles.backBtn}>
            <Ionicons name={isSaved ? "heart" : "heart-outline"} size={24} color={isSaved ? colors.error : colors.text} />
          </TouchableOpacity>
        <TouchableOpacity onPress={handleShare} style={styles.backBtn}>
          <EvilIcons name="share-google" size={24} color={colors.text} />
        </TouchableOpacity>
        </View>

      </View>

      {/* Day Selector */}
      <View style={styles.tabContainer}>
        <FlatList
          data={plan.days}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.dayNumber.toString()}
          contentContainerStyle={styles.tabContent}
          renderItem={({ item, index }) => {
            const isActive = index === activeDayIndex;
            return (
              <TouchableOpacity
                onPress={() => {setActiveDayIndex(index);scrollRef.current?.scrollTo({ y: 0, animated: true });
}}
                style={[styles.tab, isActive && styles.tabActive]}
              >
                <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
                  Day {item.dayNumber}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>

   {/* Filter Chips */}
      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterContent}>
          {FILTERS.map((filter) => {
            const isActive = selectedFilter === filter.id;
            return (
              <TouchableOpacity
                key={filter.id}
                onPress={() => setSelectedFilter(filter.id)}
                style={[styles.filterChip, isActive && styles.filterChipActive]}
              >
                <Text style={[styles.filterText, isActive && styles.filterTextActive]}>
                  {filter.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
      {/* Content */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false} ref ={scrollRef}>
        
        <View style={styles.daySummary}>
          <Text style={styles.dayTitle}>Day {activeDay.dayNumber}</Text>
          <Text style={styles.dayDescription}>{activeDay.summary}</Text>
        </View>

        <View style={styles.timeline}>
          {filteredActivities.length === 0 ? (
             <View style={styles.emptyFilterState}>
               <Text style={styles.emptyFilterText}>No activities found for this filter.</Text>
             </View>
          ) : (
            filteredActivities.map((activity, index) => {
      
              const originalIndex = activeDay.activities.indexOf(activity);

              return (
                <Animated.View 
                  key={`${activeDayIndex}-${activity.title}-${index}`} 
                  entering={FadeInRight.delay(index * 100).duration(400)}
                  style={styles.timelineItem}
                >
                  {/* Left: Time */}
                  <View style={styles.timeColumn}>
                    <Text style={styles.timeText}>{activity.startTime}</Text>
                    <View style={[
                      styles.line, 
                      index === filteredActivities.length - 1 && { backgroundColor: 'transparent' }
                    ]} />
                  </View>

                  {/* Right: Card */}
                  <View style={styles.cardContainer}>
                    <View style={styles.card}>
                      <View style={[styles.cardHeader, { backgroundColor: getActivityColor(activity.type) + '15' }]}>
                        <View style={styles.typeTag}>
                          <Ionicons name={getActivityIcon(activity.type)} size={16} color={getActivityColor(activity.type)} />
                          <Text style={[styles.typeText, { color: getActivityColor(activity.type) }]}>
                            {activity.type}
                          </Text>
                        </View>
                        <View style={styles.durationTag}>
                          <Ionicons name="timer-outline" size={14} color={colors.text} />
                          <Text style={styles.durationText}>{activity.duration}</Text>
                        </View>
                      </View>
                      
                      <View style={styles.cardBody}>
                        <Text style={styles.cardTitle}>{activity.title}</Text>
                        <Text style={styles.cardDesc} numberOfLines={3}>{activity.description}</Text>
                        
                        <View style={styles.cardFooter}>
                          <Text style={styles.costText}>
                            <Text style={{color: colors.success}}>{currentPlan.currency}</Text> {activity.costEstimate}
                          </Text>
                          <TouchableOpacity 
                            onPress={() => navigation.navigate('ActivityDetails', { 
                              activity, 
                              currency: currentPlan.currency,
                              dayIndex: activeDayIndex,
                              activityIndex: originalIndex,
                              onSave: handleUpdateActivityCost
                            })}
                          >
                            <Text style={styles.detailsLink}>Details</Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                  </View>
                </Animated.View>
              );
            })
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backBtn: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: colors.surfaceHighlight,
  },
  actionBtns: {
    flexDirection: 'row',
    gap: 8,
  },
  headerContent: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
  },
  headerSubtitle: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    marginTop: 2,
  },
  tabContainer: {
    backgroundColor: colors.surface,
    paddingBottom: 4,
  },
  tabContent: {
    paddingHorizontal: 16,
    gap: 8,
    paddingVertical: 8,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 24,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tabActive: {
    backgroundColor: colors.text,
    borderColor: colors.text,
  },
  tabText: {
    fontWeight: '600',
    color: colors.textSecondary,
  },
  tabTextActive: {
    color: colors.background,
  },
  filterContainer: {
    backgroundColor: colors.surface,
    paddingBottom: 12,
  },
  filterContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: colors.surfaceHighlight,
  },
  filterChipActive: {
    backgroundColor: colors.primary,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  filterTextActive: {
    color: '#FFF',
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 40,
  },
  daySummary: {
    marginBottom: 24,
  },
  dayTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 8,
  },
  dayDescription: {
    fontSize: 16,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  timeline: {
    marginTop: 8,
  },
  emptyFilterState: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyFilterText: {
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  timeColumn: {
    alignItems: 'center',
    width: 50,
    marginRight: 12,
    paddingTop: 2,
  },
  timeText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  line: {
    flex: 1,
    width: 2,
    backgroundColor: colors.border,
  },
  cardContainer: {
    flex: 1,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    alignItems: 'center',
  },
  typeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.surface,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  typeText: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  durationTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  durationText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.text,
  },
  cardBody: {
    padding: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 6,
  },
  cardDesc: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: 16,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.surfaceHighlight,
    paddingTop: 12,
  },
  costText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  detailsLink: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    textDecorationLine: 'underline',
  },
});




