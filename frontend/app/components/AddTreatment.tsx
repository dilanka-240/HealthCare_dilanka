import React, { useEffect, useState } from 'react';
import { Text } from 'react-native';
import { addTreatmentApi } from '../api/TreatmentApi';
import { getPatientInfo } from '../api/PatientApi';
import { Routes } from '../navigation/routes';
import { colors as Colors } from '../theme/theme';
import { AppHeader, Button, Card, Field, PatientBar, Screen } from './ui';

export default function AddTreatment({ navigation, route }: any) {
  const patientNo = route?.params?.patientNo;
  const [patientName, setPatientName] = useState('');
  const [form, setForm] = useState({ treatId: '', treat_date: '', treat_details: '' });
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
    if (!form.treatId.trim() || !form.treat_date.trim() || !form.treat_details.trim()) {
      setError('ID, date and details are required.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await addTreatmentApi(patientNo, {
        treat_id: Number(form.treatId),
        treat_date: form.treat_date,
        treat_details: form.treat_details,
      });
      navigation?.navigate?.(Routes.RecordSaved, {
        title: 'Treatment Saved',
        message: 'The treatment has been added to the patient record.',
        summary: [
          ['Patient', `${patientName || 'Patient'} (#${patientNo})`],
          ['Record', `Treatment #${form.treatId}`],
          ['Date', form.treat_date],
        ],
        patientNo,
      });
    } catch (e: any) {
      setError(e?.message || 'Could not save treatment.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen
      header={
        <AppHeader
          title="Add Treatment"
          subtitle="Create a treatment record"
          back
          onBack={() => navigation?.navigate?.(Routes.PatientInfo, { patientNo })}
        />
      }>
      <PatientBar patientNo={patientNo} name={patientName} navigation={navigation} />
      <Card>
        <Field label="Treatment ID *" placeholder="e.g. 24" value={form.treatId} onChangeText={(v) => update('treatId', v)} keyboardType="numeric" />
        <Field label="Date *" placeholder="YYYY-MM-DD" value={form.treat_date} onChangeText={(v) => update('treat_date', v)} />
        <Field label="Details / Prescription *" placeholder="Describe medication, dosage and notes..." value={form.treat_details} onChangeText={(v) => update('treat_details', v)} multiline />
        {error ? <Text style={style.error}>{error}</Text> : null}
        <Button title="Save Treatment" onPress={handleSave} loading={loading} />
      </Card>
    </Screen>
  );
}

const style = { error: { color: Colors.danger, fontSize: 12, marginBottom: 8 } };
