import React, { useEffect, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { getPatientInfo, getPatients } from '../api/PatientApi';
import { Patient } from '../types';
import { Routes } from '../navigation/routes';
import { colors as Colors } from '../theme/theme';
import { AppHeader, Avatar, Button, Card, Screen, SectionTitle, go, initialsOf } from './ui';

export default function PatientSearchScreen({ navigation }: any) {
  const [query, setQuery] = useState('');
  const [patients, setPatients] = useState<Patient[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getPatients()
      .then((list) => setPatients(Array.isArray(list) ? list : []))
      .catch(() => undefined);
  }, []);

  const openPatient = async (no: string | number) => {
    if (!String(no).trim()) return;
    setLoading(true);
    setError('');
    try {
      const info = await getPatientInfo(no);
      go(navigation, Routes.PatientInfo, { patientNo: no, patient: info });
    } catch (e: any) {
      setError(e?.message || 'Patient not found.');
    } finally {
      setLoading(false);
    }
  };

  const matches = query.trim()
    ? patients.filter((p) =>
        String(p.no).includes(query.trim()) || p.name.toLowerCase().includes(query.trim().toLowerCase()),
      )
    : patients.slice(0, 5);

  return (
    <Screen
      navActive={1}
      navigation={navigation}
      header={
        <AppHeader
          title="Find Patient"
          subtitle="Search by patient number"
          back
          onBack={() => go(navigation, Routes.Home)}
        />
      }>
      <Card style={style.searchCard}>
        <View style={style.inputWrap}>
          <View style={style.iconBox}>
            <Text style={style.icon}>Q</Text>
          </View>
          <TextInput
            style={style.input}
            placeholder="Enter patient number (e.g. 1)"
            placeholderTextColor={Colors.subtle}
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={() => openPatient(query)}
            keyboardType="default"
            returnKeyType="search"
          />
        </View>
      </Card>
      <Button title="Search" onPress={() => openPatient(query)} loading={loading} />
      {error ? <Text style={style.error}>{error}</Text> : null}

      <SectionTitle title={query.trim() ? 'Matching Patients' : 'Recent Patients'} />
      {matches.length === 0 ? (
        <Card>
          <Text style={style.empty}>No patients found. Create a new record to get started.</Text>
        </Card>
      ) : (
        matches.map((patient) => (
          <TouchableOpacity
            key={String(patient.no)}
            style={style.row}
            onPress={() => patient.no !== undefined && openPatient(patient.no)}>
            <Avatar initials={initialsOf(patient.name)} fill={Colors.infoLight} textColor={Colors.info} />
            <View style={style.rowInfo}>
              <Text style={style.name}>{patient.name}</Text>
              <Text style={style.sub}>
                Patient #{patient.no} · {patient.sex || 'N/A'}
              </Text>
            </View>
            <Text style={style.arrow}>›</Text>
          </TouchableOpacity>
        ))
      )}

      <SectionTitle title="Need a new record?" />
      <Text style={style.hint}>
        Create a patient profile before adding examinations or treatments.
      </Text>
      <Button
        title="Create New Patient"
        kind="secondary"
        onPress={() => go(navigation, Routes.CreatePatient)}
      />
    </Screen>
  );
}

const style = {
  searchCard: { padding: 14 },
  inputWrap: { flexDirection: 'row' as const, alignItems: 'center' as const, backgroundColor: '#F1F5F9', borderRadius: 10, height: 46, paddingHorizontal: 12 },
  iconBox: { width: 20, height: 20, borderRadius: 4, backgroundColor: Colors.mint, alignItems: 'center' as const, justifyContent: 'center' as const },
  icon: { fontSize: 11, fontWeight: '700' as const, color: Colors.primary },
  input: { flex: 1, marginLeft: 10, fontSize: 14, color: Colors.text, paddingVertical: 0 },
  error: { color: Colors.danger, fontSize: 12, marginTop: 8 },
  row: { flexDirection: 'row' as const, alignItems: 'center' as const, backgroundColor: Colors.white, borderRadius: 14, borderWidth: 1, borderColor: Colors.border, padding: 14, marginBottom: 10 },
  rowInfo: { flex: 1, marginLeft: 12 },
  name: { fontSize: 14, fontWeight: '600' as const, color: Colors.text },
  sub: { fontSize: 11, color: Colors.subtle, marginTop: 2 },
  arrow: { fontSize: 18, color: Colors.subtle },
  empty: { fontSize: 13, color: Colors.muted, textAlign: 'center' as const },
  hint: { fontSize: 12, color: Colors.muted, marginBottom: 12, lineHeight: 18 },
};
