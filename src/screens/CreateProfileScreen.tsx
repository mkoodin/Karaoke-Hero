/**
 * Create Profile Screen - Onboarding for new users
 */
import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useProfileStore } from '../stores/profileStore';
import { PartId, Gender } from '../types';
import Button from '../components/Button';
import Card from '../components/Card';

type CreateProfileScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'CreateProfile'>;

interface Props {
  navigation: CreateProfileScreenNavigationProp;
}

export default function CreateProfileScreen({ navigation }: Props) {
  const { createProfile } = useProfileStore();

  const [name, setName] = useState('');
  const [selectedPart, setSelectedPart] = useState<PartId | null>(null);
  const [selectedGender, setSelectedGender] = useState<Gender>('FEMALE');
  const [transposeSteps, setTransposeSteps] = useState(0);

  const handleCreate = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter your name');
      return;
    }

    if (!selectedPart) {
      Alert.alert('Error', 'Please select a part');
      return;
    }

    createProfile({
      name: name.trim(),
      partId: selectedPart,
      gender: selectedGender,
      transposeSteps,
    });

    Alert.alert('Success', 'Profile created!', [
      {
        text: 'OK',
        onPress: () => navigation.navigate('Home'),
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Create Your Profile</Text>
      <Text style={styles.description}>Set up your singing profile to get personalized coaching</Text>

      <Card>
        <Text style={styles.label}>Your Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
        />
      </Card>

      <Card>
        <Text style={styles.label}>Select Your Part</Text>
        <View style={styles.partOptions}>
          <TouchableOption
            title="Partner A"
            subtitle="Higher vocals (Amy Lee)"
            selected={selectedPart === 'A'}
            onPress={() => {
              setSelectedPart('A');
              setSelectedGender('FEMALE');
            }}
          />
          <TouchableOption
            title="Partner B"
            subtitle="Lower vocals (Paul McCoy)"
            selected={selectedPart === 'B'}
            onPress={() => {
              setSelectedPart('B');
              setSelectedGender('MALE');
            }}
          />
        </View>
      </Card>

      <Card>
        <Text style={styles.label}>Voice Type</Text>
        <View style={styles.genderOptions}>
          <TouchableOption
            title="Female Range"
            selected={selectedGender === 'FEMALE'}
            onPress={() => setSelectedGender('FEMALE')}
          />
          <TouchableOption
            title="Male Range"
            selected={selectedGender === 'MALE'}
            onPress={() => setSelectedGender('MALE')}
          />
          <TouchableOption
            title="Other"
            selected={selectedGender === 'OTHER'}
            onPress={() => setSelectedGender('OTHER')}
          />
        </View>
      </Card>

      <Card>
        <Text style={styles.label}>Key Transpose (optional)</Text>
        <Text style={styles.helperText}>Adjust the key to match your comfortable range</Text>
        <View style={styles.transposeContainer}>
          <Button title="-2" onPress={() => setTransposeSteps(-2)} variant="outline" />
          <Button title="-1" onPress={() => setTransposeSteps(-1)} variant="outline" />
          <Button title="0" onPress={() => setTransposeSteps(0)} variant="outline" />
          <Button title="+1" onPress={() => setTransposeSteps(1)} variant="outline" />
          <Button title="+2" onPress={() => setTransposeSteps(2)} variant="outline" />
        </View>
        <Text style={styles.transposeValue}>
          Current: {transposeSteps > 0 ? '+' : ''}
          {transposeSteps} semitones
        </Text>
      </Card>

      <Button title="Create Profile" onPress={handleCreate} style={styles.createButton} />
    </ScrollView>
  );
}

// TouchableOption component
interface TouchableOptionProps {
  title: string;
  subtitle?: string;
  selected: boolean;
  onPress: () => void;
}

function TouchableOption({ title, subtitle, selected, onPress }: TouchableOptionProps) {
  return (
    <TouchableOpacity
      style={[styles.option, selected && styles.selectedOption]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.optionTitle, selected && styles.selectedOptionTitle]}>{title}</Text>
      {subtitle && <Text style={styles.optionSubtitle}>{subtitle}</Text>}
    </TouchableOpacity>
  );
}

import { TouchableOpacity } from 'react-native';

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
    fontSize: 16,
    color: '#718096',
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3748',
    marginBottom: 12,
  },
  helperText: {
    fontSize: 14,
    color: '#718096',
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#2D3748',
    backgroundColor: '#FFFFFF',
  },
  partOptions: {
    gap: 12,
  },
  genderOptions: {
    flexDirection: 'row',
    gap: 8,
  },
  option: {
    borderWidth: 2,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    padding: 16,
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  selectedOption: {
    borderColor: '#6B46C1',
    backgroundColor: '#F3EFFF',
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3748',
  },
  selectedOptionTitle: {
    color: '#6B46C1',
  },
  optionSubtitle: {
    fontSize: 12,
    color: '#718096',
    marginTop: 4,
  },
  transposeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  transposeValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B46C1',
    textAlign: 'center',
    marginTop: 12,
  },
  createButton: {
    marginTop: 24,
    marginBottom: 40,
  },
});
