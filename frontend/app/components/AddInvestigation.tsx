import React, { useEffect, useState } from 'react';
import { Text } from 'react-native';
import { addInvestigation } from '../api/InvestigationApi';
import { getPatientInfo } from '../api/PatientApi';
import { Routes } from '../navigation/routes';
import { colors as Colors } from '../theme/theme';
import { AppHeader, Button, Card, Field, PatientBar, Screen } from './ui';

export default function AddInvestigation({ navigation, route }: any) {
  const patientNo = route?.params?.patientNo;
  const [patientName, setPatientName] = useState('');
  const [form, setForm] = useState({ invId: '', inv_date: '', inv_details: '', results: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (patientNo === undefined || patientNo === '') return;
    getPatientInfo(patientNo)
      .then((info: any) => setPatientName(info?.name || ''))
      .catch(() => undefined);
  }, [patientNo]);

  const update = (key: keyof typeof form, value: string) => setForm({ ...form, [key]: value });

  const handleSave = async () => {
    if (patientNo === undefined || patientNo === '') {
      setError('Select a patient first.');
      return;
    }
    if (!form.invId.trim() || !form.inv_date.trim() || !form.inv_details.trim()) {
      setError('ID, date and details are required.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await addInvestigation(patientNo, {
        invId: Number(form.invId),
        inv_date: form.inv_date,
        inv_details: form.inv_details,
        results: form.results,
      });
      navigation?.navigate?.(Routes.RecordSaved, {
        title: 'Investigation Saved',
        message: 'The investigation has been added to the patient record.',
        summary: [
          ['Patient', `${patientName || 'Patient'} (#${patientNo})`],
          ['Record', `Investigation #${form.invId}`],
          ['Date', form.inv_date],
        ],
        patientNo,
      });
    } catch (e: any) {
      setError(e?.message || 'Could not save investigation.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen
      header={
        <AppHeader
          title="Add Investigation"
          subtitle="Record lab or imaging results"
          back
          onBack={() => navigation?.navigate?.(Routes.PatientInfo, { patientNo })}
        />
      }>
      <PatientBar patientNo={patientNo} name={patientName} navigation={navigation} />
      <Card>
        <Field label="Investigation ID *" placeholder="e.g. 9" value={form.invId} onChangeText={(v) => update('invId', v)} keyboardType="numeric" />
        <Field label="Date *" placeholder="YYYY-MM-DD" value={form.inv_date} onChangeText={(v) => update('inv_date', v)} />
        <Field label="Details *" placeholder="Test name, instructions and notes..." value={form.inv_details} onChangeText={(v) => update('inv_details', v)} multiline />
        <Field label="Results" placeholder="Observations and results..." value={form.results} onChangeText={(v) => update('results', v)} multiline />
        {error ? <Text style={style.error}>{error}</Text> : null}
        <Button title="Save Investigation" onPress={handleSave} loading={loading} />
      </Card>
    </Screen>
  );
}

const style = { error: { color: Colors.danger, fontSize: 12, marginBottom: 8 } };
