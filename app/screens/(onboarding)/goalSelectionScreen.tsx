import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const GoalSelectionScreen = () => {
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
  const router = useRouter();

  const goals = [
    {
      id: 'muscle',
      title: 'Gain Muscle',
      description: 'Build strength and muscle mass',
      colors: ['#D4301E', '#ED1A3D'] as [string, string],
    },
    {
      id: 'fat',
      title: 'Lose Fat',
      description: 'Reduce body fat percentage',
      colors: ['#E31BE3', '#EDDD53'] as [string, string],
    },
    {
      id: 'maintain',
      title: 'Maintain',
      description: 'Stay fit and healthy',
      colors: ['#1F4CE0', '#34D399'] as [string, string],
    }
  ];

  const handleGoalSelect = (goalId: string) => {
    setSelectedGoal(goalId);
  };

  const handleContinue = () => {
    if (selectedGoal) {
      console.log('moving next')
    }
  };

  const renderGoalCard = (goal: typeof goals[0]) => {
    const isSelected = selectedGoal === goal.id;

    return (
      <TouchableOpacity
        key={goal.id}
        onPress={() => handleGoalSelect(goal.id)}
        activeOpacity={0.8}
        style={styles.goalCardContainer}
      >
        <LinearGradient
          colors={goal.colors}
          style={[
            styles.goalCard,
            isSelected && styles.selectedGoalCard
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.goalTitle}>
            {goal.title}
          </Text>
          <Text style={styles.goalDescription}>
            {goal.description}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  };

  return (
    <LinearGradient
      colors={['#FAFAFA', '#E6DFDF'] as [string, string]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <Text style={styles.title}>What's your goal?</Text>
          <Text style={styles.subtitle}>Help us personalize your experience</Text>
          
          <View style={styles.goalsContainer}>
            {goals.map(renderGoalCard)}
          </View>
        </View>

        <View style={styles.footer}>
          <TouchableOpacity
            style={[
              styles.continueButton,
              !selectedGoal && styles.continueButtonDisabled
            ]}
            onPress={handleContinue}
            disabled={!selectedGoal}
          >
            <Text style={styles.continueButtonText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default GoalSelectionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1A1717',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#1A1717',
    marginBottom: 50,
  },
  goalsContainer: {
    gap: 20,
  },
  goalCardContainer: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  goalCard: {
    padding: 24,
    alignItems: 'center',
    borderRadius: 16,
  },
  selectedGoalCard: {
    borderWidth: 3,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  goalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  goalDescription: {
    fontSize: 14,
    color: '#FFFFFF',
    textAlign: 'center',
    opacity: 0.9,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  footer: {
    padding: 24,
    paddingBottom: 40,
  },
  continueButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  continueButtonDisabled: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  continueButtonText: {
    color: '#7C3AED',
    fontSize: 16,
    fontWeight: '600',
  },
});