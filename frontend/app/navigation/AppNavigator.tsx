import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Routes } from './routes';

import LoginScreen from '../components/LoginScreen';
import HomeScreen from '../components/HomeScreen';
import PatientSearchScreen from '../components/PatientSearchScreen';
import ShowPatientInfo from '../components/ShowPatientInfo';
import CreatePatient from '../components/CreatePatient';
import PatientListScreen from '../components/PatientListScreen';
import AddExamination from '../components/AddExamination';
import UpdateExamination from '../components/UpdateExamination';
import AddTreatment from '../components/AddTreatment';
import UpdateTreatment from '../components/UpdateTreatment';
import AddInvestigation from '../components/AddInvestigation';
import UpdateInvestigation from '../components/UpdateInvestigation';
import ProfileScreen from '../components/ProfileScreen';
import RecordSavedScreen from '../components/RecordSavedScreen';

const Stack = createStackNavigator();

const screens = [
  [Routes.Login, LoginScreen],
  [Routes.Home, HomeScreen],
  [Routes.PatientSearch, PatientSearchScreen],
  [Routes.PatientInfo, ShowPatientInfo],
  [Routes.CreatePatient, CreatePatient],
  [Routes.PatientList, PatientListScreen],
  [Routes.AddExamination, AddExamination],
  [Routes.UpdateExamination, UpdateExamination],
  [Routes.AddTreatment, AddTreatment],
  [Routes.UpdateTreatment, UpdateTreatment],
  [Routes.AddInvestigation, AddInvestigation],
  [Routes.UpdateInvestigation, UpdateInvestigation],
  [Routes.Profile, ProfileScreen],
  [Routes.RecordSaved, RecordSavedScreen],
] as const;

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={Routes.Login}
        screenOptions={{ headerShown: false, gestureEnabled: true }}>
        {screens.map(([name, component]) => (
          <Stack.Screen key={name} name={name} component={component} />
        ))}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
