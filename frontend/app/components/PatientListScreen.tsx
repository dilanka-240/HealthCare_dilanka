import React, { useEffect, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { getPatientInfo, getPatients } from '../api/PatientApi';
import { Patient } from '../types';
import { session } from '../state/session';
import { Routes } from '../navigation/routes';
import { colors as Colors } from '../theme/theme';
import { AppHeader, Avatar, Button, Card, Pill, Screen, go, initialsOf } from './ui';

const filters = ['All', 'Male', 'Female'];

export default function PatientListScreen({ navigation }: any) {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [error, setError] = useState('');

  useEffect(() => {
    getPatients()
      .then((list) => setPatients(Array.isArray(list) ? list : []))
      .catch((e) => setError(e?.message || 'Could not load patients.'));
  }, []);

  const visible = patients.filter((patient) => {
    const text = `${patient.name} ${patient.no}`.toLowerCase();
    const matchesQuery = !query.trim() || text.includes(query.trim().toLowerCase());
    const matchesSex =
      filter === 'All' || (patient.sex || '').toUpperCase() === filter.toUpperCase();
    return matchesQuery && matchesSex;
  });

  const openPatient = async (patient: Patient) => {
    try {
      const info = await getPatientInfo(patient.no as string | number);
      go(navigation, Routes.PatientInfo, { patientNo: patient.no, patient: info });
    } catch (e: any) {
      setError(e?.message || 'Could not open this patient.');
    }
  };

  return (
    <Screen
      navActive={1}
      navigation={navigation}
      header={
        <AppHeader
          title="Patients"
          subtitle={`${patients.length} registered patients`}
          initials={initialsOf(session.doctorName)}
          onAvatar={() => go(navigation, Routes.Profile)}
        />
      }>
      <Card style={style.searchCard}>
        <View style={style.inputWrap}>
          <View style={style.iconBox}>
            <Text style={style.icon}>Q</Text>
          </View>
          <TextInput
            style={style.input}
            placeholder="Search name or patient #"
            placeholderTextColor={Colors.subtle}
            value={query}
            onChangeText={setQuery}
          />
        </View>
      </Card>

      <View style={style.filters}>
        {filters.map((item) => (
          <Pill key={item} label={item} active={filter === item} onPress={() => setFilter(item)} />
        ))}
      </View>

      {error ? <Text style={style.error}>{error}</Text> : null}

      {visible.length === 0 ? (
        <Card>
          <Text style={style.empty}>No patients match this search.</Text>
        </Card>
      ) : (
        visible.map((patient) => {
          const hasAllergy = Boolean(patient.allergies && patient.allergies.trim());
          return (
            <TouchableOpacity
              key={String(patient.no)}
              style={style.row}
              onPress={() => openPatient(patient)}>
              <Avatar
                initials={initialsOf(patient.name)}
                size={32}
                fill={hasAllergy ? Colors.dangerLight : Colors.primaryLight}
                textColor={hasAllergy ? Colors.danger : Colors.primary}
              />
              <View style={style.rowInfo}>
                <Text style={style.name}>{patient.name}</Text>
                <Text style={style.sub}>
                  #{patient.no} · {patient.sex || 'N/A'}
                </Text>
              </View>
              {hasAllergy ? (
                <View style={style.allergyBadge}>
                  <Text style={style.allergyText}>Allergy</Text>
                </View>
              ) : null}
              <Text style={style.arrow}>›</Text>
            </TouchableOpacity>
          );
        })
      )}

      <Button
        title="Add New Patient"
        onPress={() => go(navigation, Routes.CreatePatient)}
      />
    </Screen>
  );
}

const style = {
  searchCard: { padding: 14, marginBottom: 12 },
  inputWrap: { flexDirection: 'row' as const, alignItems: 'center' as const, backgroundColor: '#F1F5F9', borderRadius: 10, height: 44, paddingHorizontal: 12 },
  iconBox: { width: 18, height: 18, borderRadius: 4, backgroundColor: Colors.mint, alignItems: 'center' as const, justifyContent: 'center' as const },
  icon: { fontSize: 10, fontWeight: '700' as const, color: Colors.primary },
  input: { flex: 1, marginLeft: 10, fontSize: 14, color: Colors.text, paddingVertical: 0 },
  filters: { flexDirection: 'row' as const, marginBottom: 14 },
  row: { flexDirection: 'row' as const, alignItems: 'center' as const, backgroundColor: Colors.white, borderRadius: 14, borderWidth: 1, borderColor: Colors.border, padding: 14, marginBottom: 10 },
  rowInfo: { flex: 1, marginLeft: 12 },
  name: { fontSize: 14, fontWeight: '600' as const, color: Colors.text },
  sub: { fontSize: 11, color: Colors.subtle, marginTop: 2 },
  allergyBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999, backgroundColor: Colors.dangerLight, marginRight: 4 },
  allergyText: { fontSize: 10, fontWeight: '600' as const, color: Colors.danger },
  arrow: { fontSize: 18, color: Colors.subtle },
  error: { color: Colors.danger, fontSize: 12, marginBottom: 10 },
  empty: { fontSize: 13, color: Colors.muted, textAlign: 'center' as const },
};
