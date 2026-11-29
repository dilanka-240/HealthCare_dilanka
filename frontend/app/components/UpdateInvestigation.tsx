import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { deleteInvestigation, updateInvestigation } from '../api/InvestigationApi';
import { getPatientInfo } from '../api/PatientApi';
import { Routes } from '../navigation/routes';
import { colors as Colors } from '../theme/theme';
import { AppHeader, Button, Card, Field, PatientBar, Screen } from './ui';

export default function UpdateInvestigation({ navigation, route }: any) {
  const patientNo = route?.params?.patientNo;
  const investigation = route?.params?.investigation || {};
  const invId = investigation.invId ?? investigation.inv_id ?? '';
  const [patientName, setPatientName] = useState('');
  const [details, setDetails] = useState(String(investigation.inv_details || ''));
  const [date] = useState(String(investigation.inv_date || ''));
  const [results] = useState(String(investigation.results || ''));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (patientNo === undefined || patientNo === '') return;
    getPatientInfo(patientNo)
      .then((info: any) => setPatientName(info?.name || ''))
      .catch(() => undefined);
  }, [patientNo]);

  const handleSave = async () => {
    if (!invId || !details.trim()) {
      setError('Details are required.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await updateInvestigation(patientNo, invId, { inv_details: details });
      navigation?.navigate?.(Routes.RecordSaved, {
        title: 'Investigation Updated',
        message: 'The investigation details have been updated.',
        summary: [
          ['Patient', `${patientName || 'Patient'} (#${patientNo})`],
          ['Record', `Investigation #${invId}`],
          ['Date', date || '-'],
        ],
        patientNo,
      });
    } catch (e: any) {
      setError(e?.message || 'Could not update investigation.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteInvestigation(patientNo, invId);
      navigation?.navigate?.(Routes.PatientList);
    } catch (e: any) {
      setError(e?.message || 'Could not delete investigation.');
    }
  };

  return (
    <Screen
      header={
        <AppHeader
          title="Update Investigation"
          subtitle="Edit investigation details"
          back
          onBack={() => navigation?.navigate?.(Routes.PatientInfo, { patientNo })}
        />
      }>
      <PatientBar patientNo={patientNo} name={patientName} navigation={navigation} />
      <Card>
        <Field label="Investigation ID" value={String(invId)} editable={false} />
        <Field label="Date" value={date} editable={false} />
        <Field label="Details" value={details} onChangeText={setDetails} multiline />
        <Field label="Results" value={results} editable={false} multiline />
        {error ? <Text style={style.error}>{error}</Text> : null}
        <Button title="Update Investigation" onPress={handleSave} loading={loading} />
        <TouchableOpacity onPress={handleDelete} accessibilityLabel="Delete Investigation">
          <Text style={style.delete}>Delete Investigation</Text>
        </TouchableOpacity>
      </Card>
    </Screen>
  );
}

const style = {
  error: { color: Colors.danger, fontSize: 12, marginBottom: 8 },
  delete: { color: Colors.danger, fontSize: 13, fontWeight: '600' as const, textAlign: 'center' as const, marginTop: 14 },
};
