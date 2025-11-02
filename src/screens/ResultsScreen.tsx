/**
 * Results Screen - Display practice session results
 */
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';
import { usePracticeStore } from '../stores/practiceStore';
import Button from '../components/Button';
import Card from '../components/Card';
import ScoreCircle from '../components/ScoreCircle';

type ResultsScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Results'>;
type ResultsScreenRouteProp = RouteProp<RootStackParamList, 'Results'>;

interface Props {
  navigation: ResultsScreenNavigationProp;
  route: ResultsScreenRouteProp;
}

export default function ResultsScreen({ navigation, route }: Props) {
  const { takeId } = route.params;
  const { practiceTakes } = usePracticeStore();

  const take = practiceTakes.find((t) => t.id === takeId);

  if (!take) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Practice session not found</Text>
        <Button title="Go Back" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  const { analysis } = take;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Practice Results</Text>

      {/* Overall score */}
      <Card style={styles.overallCard}>
        <ScoreCircle score={analysis.overall} size={120} label="Overall" />
      </Card>

      {/* Individual scores */}
      <Card>
        <Text style={styles.sectionTitle}>Detailed Scores</Text>

        <View style={styles.scoreRow}>
          <Text style={styles.scoreLabel}>Intonation (Pitch)</Text>
          <View style={styles.scoreValue}>
            <Text style={styles.scoreNumber}>{analysis.intonationScore}</Text>
            <Text style={styles.scorePercent}>%</Text>
          </View>
        </View>

        <View style={styles.scoreRow}>
          <Text style={styles.scoreLabel}>Timing</Text>
          <View style={styles.scoreValue}>
            <Text style={styles.scoreNumber}>{analysis.timingScore}</Text>
            <Text style={styles.scorePercent}>%</Text>
          </View>
        </View>

        <View style={styles.scoreRow}>
          <Text style={styles.scoreLabel}>Breath Support</Text>
          <View style={styles.scoreValue}>
            <Text style={styles.scoreNumber}>{analysis.breathScore}</Text>
            <Text style={styles.scorePercent}>%</Text>
          </View>
        </View>

        <View style={styles.scoreRow}>
          <Text style={styles.scoreLabel}>Diction</Text>
          <View style={styles.scoreValue}>
            <Text style={styles.scoreNumber}>{analysis.dictionScore}</Text>
            <Text style={styles.scorePercent}>%</Text>
          </View>
        </View>

        <View style={styles.scoreRow}>
          <Text style={styles.scoreLabel}>Dynamics</Text>
          <View style={styles.scoreValue}>
            <Text style={styles.scoreNumber}>{analysis.dynamicsScore}</Text>
            <Text style={styles.scorePercent}>%</Text>
          </View>
        </View>
      </Card>

      {/* Coaching tips */}
      <Card>
        <Text style={styles.sectionTitle}>Coaching Tips</Text>
        {analysis.tips.map((tip, index) => (
          <View key={index} style={styles.tipItem}>
            <Text style={styles.tipBullet}>•</Text>
            <Text style={styles.tipText}>{tip}</Text>
          </View>
        ))}
      </Card>

      {/* Actions */}
      <Button
        title="Practice Again"
        onPress={() => navigation.goBack()}
        style={styles.actionButton}
      />
      <Button
        title="View All Progress"
        onPress={() => navigation.navigate('Progress')}
        variant="outline"
        style={styles.actionButton}
      />
    </ScrollView>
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
    marginBottom: 20,
    textAlign: 'center',
  },
  overallCard: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 16,
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  scoreLabel: {
    fontSize: 16,
    color: '#2D3748',
  },
  scoreValue: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  scoreNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6B46C1',
  },
  scorePercent: {
    fontSize: 14,
    color: '#718096',
    marginLeft: 2,
  },
  tipItem: {
    flexDirection: 'row',
    marginVertical: 6,
  },
  tipBullet: {
    fontSize: 16,
    color: '#6B46C1',
    marginRight: 8,
    fontWeight: 'bold',
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    color: '#2D3748',
    lineHeight: 20,
  },
  actionButton: {
    marginTop: 12,
  },
  errorText: {
    fontSize: 18,
    color: '#718096',
    textAlign: 'center',
    marginVertical: 20,
  },
});
