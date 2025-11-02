/**
 * Learning Plan Screen - View and select learning plans
 */
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useProgressStore } from '../stores/progressStore';
import { DEFAULT_LEARNING_PLANS, DEFAULT_DRILLS, LearningPlan, Drill } from '../types';
import Card from '../components/Card';

type LearningPlanScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'LearningPlan'>;

interface Props {
  navigation: LearningPlanScreenNavigationProp;
}

export default function LearningPlanScreen({ navigation }: Props) {
  const { selectedLearningPlan, setLearningPlan } = useProgressStore();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Learning Plan</Text>
      <Text style={styles.description}>
        Choose a practice schedule that fits your goals and availability
      </Text>

      {/* Learning Plans */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Practice Plans</Text>

        {DEFAULT_LEARNING_PLANS.map((plan) => (
          <LearningPlanCard
            key={plan.id}
            plan={plan}
            selected={selectedLearningPlan.id === plan.id}
            onSelect={() => setLearningPlan(plan)}
          />
        ))}
      </View>

      {/* Current Plan Details */}
      <Card>
        <Text style={styles.sectionTitle}>Your Current Plan</Text>
        <Text style={styles.planName}>{selectedLearningPlan.name}</Text>
        <Text style={styles.planDescription}>{selectedLearningPlan.description}</Text>

        <View style={styles.planStats}>
          <View style={styles.planStat}>
            <Text style={styles.planStatValue}>{selectedLearningPlan.durationWeeks}</Text>
            <Text style={styles.planStatLabel}>Weeks</Text>
          </View>
          <View style={styles.planStat}>
            <Text style={styles.planStatValue}>{selectedLearningPlan.minutesPerDay}</Text>
            <Text style={styles.planStatLabel}>Min/Day</Text>
          </View>
          <View style={styles.planStat}>
            <Text style={styles.planStatValue}>{selectedLearningPlan.daysPerWeek}</Text>
            <Text style={styles.planStatLabel}>Days/Week</Text>
          </View>
        </View>
      </Card>

      {/* Recommended Drills */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recommended Drills</Text>
        <Text style={styles.description}>Practice these exercises before each session</Text>

        {DEFAULT_DRILLS.map((drill) => (
          <DrillCard key={drill.id} drill={drill} />
        ))}
      </View>

      {/* Practice Tips */}
      <Card>
        <Text style={styles.sectionTitle}>Practice Tips</Text>
        <View style={styles.tipItem}>
          <Text style={styles.tipBullet}>🎵</Text>
          <Text style={styles.tipText}>
            Best practice times: late morning (10-11am) or late afternoon (4-6pm) when voice is naturally warmed
          </Text>
        </View>
        <View style={styles.tipItem}>
          <Text style={styles.tipBullet}>💧</Text>
          <Text style={styles.tipText}>Stay hydrated - drink water before and during practice</Text>
        </View>
        <View style={styles.tipItem}>
          <Text style={styles.tipBullet}>🔥</Text>
          <Text style={styles.tipText}>Always warm up for 5-10 minutes before intense singing</Text>
        </View>
        <View style={styles.tipItem}>
          <Text style={styles.tipBullet}>🎯</Text>
          <Text style={styles.tipText}>Focus on one section at a time rather than the whole song</Text>
        </View>
        <View style={styles.tipItem}>
          <Text style={styles.tipBullet}>⏸️</Text>
          <Text style={styles.tipText}>Take breaks if you feel vocal strain - rest is crucial</Text>
        </View>
      </Card>
    </ScrollView>
  );
}

// LearningPlanCard component
interface LearningPlanCardProps {
  plan: LearningPlan;
  selected: boolean;
  onSelect: () => void;
}

function LearningPlanCard({ plan, selected, onSelect }: LearningPlanCardProps) {
  return (
    <TouchableOpacity onPress={onSelect} activeOpacity={0.7}>
      <Card style={selected ? [styles.planCard, styles.selectedPlanCard] : styles.planCard}>
        <View style={styles.planHeader}>
          <Text style={[styles.planCardName, selected && styles.selectedText]}>{plan.name}</Text>
          {selected && <Text style={styles.selectedBadge}>✓ Active</Text>}
        </View>
        <Text style={styles.planCardDescription}>{plan.description}</Text>
        <View style={styles.planCardStats}>
          <Text style={styles.planCardStat}>{plan.durationWeeks} weeks</Text>
          <Text style={styles.planCardStat}>•</Text>
          <Text style={styles.planCardStat}>{plan.minutesPerDay} min/day</Text>
          <Text style={styles.planCardStat}>•</Text>
          <Text style={styles.planCardStat}>{plan.daysPerWeek} days/week</Text>
        </View>
      </Card>
    </TouchableOpacity>
  );
}

// DrillCard component
interface DrillCardProps {
  drill: Drill;
}

function DrillCard({ drill }: DrillCardProps) {
  return (
    <Card style={styles.drillCard}>
      <View style={styles.drillHeader}>
        <Text style={styles.drillName}>{drill.name}</Text>
        <Text style={styles.drillDuration}>{drill.durationMinutes} min</Text>
      </View>
      <Text style={styles.drillDescription}>{drill.description}</Text>
      <Text style={styles.drillType}>{drill.type.replace(/_/g, ' ')}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FAFC',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#718096',
    marginBottom: 20,
    lineHeight: 20,
  },
  section: {
    marginVertical: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 12,
  },
  planCard: {
    marginVertical: 6,
  },
  selectedPlanCard: {
    borderWidth: 2,
    borderColor: '#6B46C1',
    backgroundColor: '#F3EFFF',
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  planCardName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  selectedText: {
    color: '#6B46C1',
  },
  selectedBadge: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B46C1',
    backgroundColor: '#E9D8FD',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  planCardDescription: {
    fontSize: 14,
    color: '#718096',
    marginBottom: 8,
    lineHeight: 20,
  },
  planCardStats: {
    flexDirection: 'row',
    gap: 8,
  },
  planCardStat: {
    fontSize: 12,
    color: '#A0AEC0',
  },
  planName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#6B46C1',
    marginBottom: 8,
  },
  planDescription: {
    fontSize: 14,
    color: '#718096',
    marginBottom: 16,
    lineHeight: 20,
  },
  planStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  planStat: {
    alignItems: 'center',
  },
  planStatValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6B46C1',
    marginBottom: 4,
  },
  planStatLabel: {
    fontSize: 12,
    color: '#718096',
  },
  drillCard: {
    marginVertical: 6,
  },
  drillHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  drillName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D3748',
  },
  drillDuration: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B46C1',
  },
  drillDescription: {
    fontSize: 14,
    color: '#718096',
    marginBottom: 8,
    lineHeight: 20,
  },
  drillType: {
    fontSize: 11,
    color: '#A0AEC0',
    textTransform: 'capitalize',
  },
  tipItem: {
    flexDirection: 'row',
    marginVertical: 8,
    alignItems: 'flex-start',
  },
  tipBullet: {
    fontSize: 18,
    marginRight: 12,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    color: '#2D3748',
    lineHeight: 20,
  },
});
