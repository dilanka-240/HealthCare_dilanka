import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { deleteExamination, updateExamination } from '../api/ExaminationApi';
import { getPatientInfo } from '../api/PatientApi';
import { Routes } from '../navigation/routes';
import { colors as Colors } from '../theme/theme';
import { AppHeader, Button, Card, Field, PatientBar, Screen } from './ui';

export default function UpdateExamination({ navigation, route }: any) {
  const patientNo = route?.params?.patientNo;
  const exam = route?.params?.exam || {};
  const [patientName, setPatientName] = useState('');
  const [form, setForm] = useState({
    examId: String(exam.examId ?? exam.exam_id ?? ''),
    exam_date: String(exam.exam_date || ''),
    bp: String(exam.bp ?? ''),
    hp: String(exam.hp ?? ''),
    wi: String(exam.wi ?? ''),
    temp: String(exam.temp ?? ''),
  });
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
    if (!form.examId) {
      setError('This examination has no ID.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await updateExamination(patientNo, form.examId, {
        bp: Number(form.bp) || 0,
        hp: Number(form.hp) || 0,
        wi: Number(form.wi) || 0,
        temp: Number(form.temp) || 0,
      });
      navigation?.navigate?.(Routes.RecordSaved, {
        title: 'Examination Updated',
        message: 'The vital signs have been updated.',
        summary: [
          ['Patient', `${patientName || 'Patient'} (#${patientNo})`],
          ['Record', `Examination #${form.examId}`],
          ['Date', form.exam_date || '-'],
        ],
        patientNo,
      });
    } catch (e: any) {
      setError(e?.message || 'Could not update examination.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteExamination(patientNo, form.examId);
      navigation?.navigate?.(Routes.PatientList);
    } catch (e: any) {
      setError(e?.message || 'Could not delete examination.');
    }
  };

  return (
    <Screen
      header={
        <AppHeader
          title="Update Examination"
          subtitle="Edit existing vital signs"
          back
          onBack={() => navigation?.navigate?.(Routes.PatientInfo, { patientNo })}
        />
      }>
      <PatientBar patientNo={patientNo} name={patientName} navigation={navigation} />
      <Card>
        <Field label="Exam ID" value={form.examId} editable={false} />
        <Field label="Date" value={form.exam_date} editable={false} />
        <Text style={style.sectionTitle}>Vital Signs</Text>
        <View style={style.section}>
          <Field style={style.half} label="Blood Pressure" value={form.bp} onChangeText={(v) => update('bp', v)} keyboardType="numeric" />
          <Field style={style.half} label="Heart Pressure" value={form.hp} onChangeText={(v) => update('hp', v)} keyboardType="numeric" />
        </View>
        <View style={style.section}>
          <Field style={style.half} label="Weight (kg)" value={form.wi} onChangeText={(v) => update('wi', v)} keyboardType="numeric" />
          <Field style={style.half} label="Temperature (°C)" value={form.temp} onChangeText={(v) => update('temp', v)} keyboardType="numeric" />
        </View>
        {error ? <Text style={style.error}>{error}</Text> : null}
        <Button title="Save Changes" onPress={handleSave} loading={loading} />
        <TouchableOpacity onPress={handleDelete} accessibilityLabel="Delete Examination">
          <Text style={style.delete}>Delete Examination</Text>
        </TouchableOpacity>
      </Card>
    </Screen>
  );
}

const style = {
  sectionTitle: { fontSize: 14, fontWeight: '700' as const, color: Colors.text, marginBottom: 12 },
  section: { flexDirection: 'row' as const, justifyContent: 'space-between' as const },
  half: { width: '48%' as any },
  error: { color: Colors.danger, fontSize: 12, marginBottom: 8 },
  delete: { color: Colors.danger, fontSize: 13, fontWeight: '600' as const, textAlign: 'center' as const, marginTop: 14 },
};
