import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { createPatient } from '../api/PatientApi';
import { Routes } from '../navigation/routes';
import { colors as Colors } from '../theme/theme';
import { AppHeader, Button, Card, Field, Pill, Screen } from './ui';

export default function CreatePatient({ navigation }: any) {
  const [form, setForm] = useState({
    name: '',
    birthday: '',
    sex: 'FEMALE',
    occupation: '',
    allergies: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const update = (key: keyof typeof form, value: string) => setForm({ ...form, [key]: value });

  const handleCreate = async () => {
    if (!form.name.trim() || !form.birthday.trim()) {
      setError('Full name and birthday are required.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const created = await createPatient(form);
      navigation?.navigate?.(Routes.RecordSaved, {
        title: 'Patient Created',
        message: `${form.name} has been added to the clinic.`,
        summary: [
          ['Patient', `${form.name} (#${created?.no ?? '-'})`],
          ['Birthday', form.birthday],
          ['Sex', form.sex],
        ],
        patientNo: created?.no,
      });
    } catch (e: any) {
      setError(e?.message || 'Could not create patient.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen
      header={
        <AppHeader
          title="New Patient"
          subtitle="Add a patient to the clinic"
          back
          onBack={() => navigation?.navigate?.(Routes.PatientList)}
        />
      }>
      <Card>
        <Field label="Full Name *" placeholder="e.g. Anushka Silva" value={form.name} onChangeText={(v) => update('name', v)} />
        <Field label="Birthday *" placeholder="YYYY-MM-DD" value={form.birthday} onChangeText={(v) => update('birthday', v)} />

        <Text style={style.label}>Sex *</Text>
        <View style={style.sexRow}>
          <Pill label="Male" active={form.sex === 'MALE'} onPress={() => update('sex', 'MALE')} />
          <Pill label="Female" active={form.sex === 'FEMALE'} onPress={() => update('sex', 'FEMALE')} />
        </View>

        <Field label="Occupation" placeholder="e.g. Teacher" value={form.occupation} onChangeText={(v) => update('occupation', v)} />
        <Field label="Allergies" placeholder="e.g. Penicillin" value={form.allergies} onChangeText={(v) => update('allergies', v)} multiline />

        <Text style={style.note}>Fields marked * are required</Text>
        {error ? <Text style={style.error}>{error}</Text> : null}
        <Button title="Create Patient" onPress={handleCreate} loading={loading} />
      </Card>
    </Screen>
  );
}

const style = {
  label: { fontSize: 12, fontWeight: '600' as const, color: Colors.muted, marginBottom: 6 },
  sexRow: { flexDirection: 'row' as const, justifyContent: 'space-between' as const, marginBottom: 12 },
  note: { fontSize: 11, color: Colors.subtle, marginBottom: 12 },
  error: { fontSize: 12, color: Colors.danger, marginBottom: 8 },
};
