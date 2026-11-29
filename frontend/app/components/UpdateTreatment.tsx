import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { deleteTreatmentApi, updateTreatmentApi } from '../api/TreatmentApi';
import { getPatientInfo } from '../api/PatientApi';
import { Routes } from '../navigation/routes';
import { colors as Colors } from '../theme/theme';
import { AppHeader, Button, Card, Field, PatientBar, Screen } from './ui';

export default function UpdateTreatment({ navigation, route }: any) {
  const patientNo = route?.params?.patientNo;
  const treatment = route?.params?.treatment || {};
  const treatId = treatment.treatId ?? treatment.treat_id ?? '';
  const [patientName, setPatientName] = useState('');
  const [details, setDetails] = useState(String(treatment.treat_details || ''));
  const [date] = useState(String(treatment.treat_date || ''));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (patientNo === undefined || patientNo === '') return;
    getPatientInfo(patientNo)
      .then((info: any) => setPatientName(info?.name || ''))
      .catch(() => undefined);
  }, [patientNo]);

  const handleSave = async () => {
    if (!treatId || !details.trim()) {
      setError('Details are required.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await updateTreatmentApi(patientNo, treatId, { treat_details: details });
      navigation?.navigate?.(Routes.RecordSaved, {
        title: 'Treatment Updated',
        message: 'The treatment details have been updated.',
        summary: [
          ['Patient', `${patientName || 'Patient'} (#${patientNo})`],
          ['Record', `Treatment #${treatId}`],
          ['Date', date || '-'],
        ],
        patientNo,
      });
    } catch (e: any) {
      setError(e?.message || 'Could not update treatment.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTreatmentApi(patientNo, treatId);
      navigation?.navigate?.(Routes.PatientList);
    } catch (e: any) {
      setError(e?.message || 'Could not delete treatment.');
    }
  };

  return (
    <Screen
      header={
        <AppHeader
          title="Update Treatment"
          subtitle="Edit an existing treatment"
          back
          onBack={() => navigation?.navigate?.(Routes.PatientInfo, { patientNo })}
        />
      }>
      <PatientBar patientNo={patientNo} name={patientName} navigation={navigation} />
      <Card>
        <Field label="Treatment ID" value={String(treatId)} editable={false} />
        <Field label="Date" value={date} editable={false} />
        <Field label="Details / Prescription" value={details} onChangeText={setDetails} multiline />
        {error ? <Text style={style.error}>{error}</Text> : null}
        <Button title="Update Treatment" onPress={handleSave} loading={loading} />
        <TouchableOpacity onPress={handleDelete} accessibilityLabel="Delete Treatment">
          <Text style={style.delete}>Delete Treatment</Text>
        </TouchableOpacity>
      </Card>
    </Screen>
  );
}

const style = {
  error: { color: Colors.danger, fontSize: 12, marginBottom: 8 },
  delete: { color: Colors.danger, fontSize: 13, fontWeight: '600' as const, textAlign: 'center' as const, marginTop: 14 },
};
