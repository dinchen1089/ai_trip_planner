
import React, { useRef, useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  ScrollView, 
  StyleSheet, 
  Share,
  FlatList,
  Dimensions
} from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { EvilIcons } from "@react-native-vector-icons/evil-icons";

import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useThemeStore } from '../theme/useThemeStore';
import { RootStackParamList, ThemeColors } from '../types/types';
import Ionicons from '@react-native-vector-icons/ionicons';


const { width } = Dimensions.get('window');

export const ResultScreen = () => {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'Result'>>();
  const { colors } = useThemeStore();
  const { plan } = route.params;

  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const activeDay = plan.days[activeDayIndex] || plan.days[0];

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out my trip to ${plan.destination}! It costs ${plan.currency} ${plan.totalCostEstimate}.`,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const getActivityIcon = (type: string) => {
    switch(type) {
      case 'food': return 'fast-food';
      case 'activity': return 'camera';
      case 'transport': return 'bus';
      case 'accommodation': return 'bed';
      default: return 'location';
    }
  };

  const getActivityColor = (type: string) => {
    switch(type) {
      case 'food': return '#F97316'; // Orange
      case 'activity': return '#3B82F6'; // Blue
      case 'transport': return '#64748B'; // Slate
      case 'accommodation': return '#6366F1'; // Indigo
      default: return colors.primary;
    }
  };

  const styles = getStyles(colors);
  const scrollRef = useRef<ScrollView>(null);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <EvilIcons name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>{plan.destination}</Text>
          <Text style={styles.headerSubtitle}>
            {plan.days.length} Nights • {plan.currency} {plan.totalCostEstimate.toLocaleString()}
          </Text>
        </View>
        <TouchableOpacity onPress={handleShare} style={styles.backBtn}>
          <EvilIcons name="share-google" size={24} color={colors.text} />
        </TouchableOpacity>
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

      {/* Content */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}
      ref={scrollRef}
      >
        
        <View style={styles.daySummary}>
          <Text style={styles.dayTitle}>Day {activeDay.dayNumber}</Text>
          <Text style={styles.dayDescription}>{activeDay.summary}</Text>
        </View>

        <View style={styles.timeline}>
          {activeDay.activities.map((activity, index) => (
            <Animated.View 
              key={index} 
              entering={FadeInRight.delay(index * 100).duration(400)}
              style={styles.timelineItem}
            >
              {/* Left: Time */}
              <View style={styles.timeColumn}>
                <Text style={styles.timeText}>{activity.startTime}</Text>
                <View style={[
                  styles.line, 
                  index === activeDay.activities.length - 1 && { backgroundColor: 'transparent' }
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
                      <Ionicons name="time" size={14} color={colors.text} />
                      <Text style={styles.durationText}>{activity.duration}</Text>
                    </View>
                  </View>
                  
                  <View style={styles.cardBody}>
                    <Text style={styles.cardTitle}>{activity.title}</Text>
                    <Text style={styles.cardDesc} numberOfLines={3}>{activity.description}</Text>
                    
                    <View style={styles.cardFooter}>
                      <Text style={styles.costText}>
                        <Text style={{color: colors.success}}>{plan.currency}</Text> {activity.costEstimate}
                      </Text>
                      <TouchableOpacity>
                        <Text style={styles.detailsLink}>Details</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
            </Animated.View>
          ))}
        </View>
      </ScrollView>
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
    paddingBottom: 12,
  },
  tabContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 24,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    marginTop:10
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

