import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { addExamination } from '../api/ExaminationApi';
import { getPatientInfo } from '../api/PatientApi';
import { Routes } from '../navigation/routes';
import { colors as Colors } from '../theme/theme';
import { AppHeader, Button, Card, Field, PatientBar, Screen } from './ui';

export default function AddExamination({ navigation, route }: any) {
  const patientNo = route?.params?.patientNo;
  const [patientName, setPatientName] = useState(route?.params?.patient?.name || '');
  const [form, setForm] = useState({ examId: '', exam_date: '', bp: '', hp: '', wi: '', temp: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const passedPatient = route?.params?.patient;
    if (patientNo === undefined || patientNo === '' || passedPatient?.name) return;
    getPatientInfo(patientNo)
      .then((info: any) => setPatientName(info?.name || ''))
      .catch(() => undefined);
  }, [patientNo, route?.params?.patient]);

  const update = (key: keyof typeof form, value: string) => setForm({ ...form, [key]: value });

  const handleSave = async () => {
    if (patientNo === undefined || patientNo === '') {
      setError('Select a patient first.');
      return;
    }
    if (!form.examId.trim() || !form.exam_date.trim()) {
      setError('Exam ID and date are required.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await addExamination(patientNo, {
        examId: Number(form.examId),
        exam_date: form.exam_date,
        bp: Number(form.bp) || 0,
        hp: Number(form.hp) || 0,
        wi: Number(form.wi) || 0,
        temp: Number(form.temp) || 0,
      });
      navigation?.navigate?.(Routes.RecordSaved, {
        title: 'Examination Saved',
        message: 'The examination has been added to the patient record.',
        summary: [
          ['Patient', `${patientName || 'Patient'} (#${patientNo})`],
          ['Record', `Examination #${form.examId}`],
          ['Date', form.exam_date],
        ],
        patientNo,
      });
    } catch (e: any) {
      setError(e?.message || 'Could not save examination.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen
      header={
        <AppHeader
          title="Add Examination"
          subtitle="Record new vitals for a patient"
          back
          onBack={() => navigation?.navigate?.(Routes.PatientInfo, { patientNo })}
        />
      }>
      <PatientBar patientNo={patientNo} name={patientName} navigation={navigation} />
      <Card>
        <Field label="Exam ID *" placeholder="e.g. 18" value={form.examId} onChangeText={(v) => update('examId', v)} keyboardType="numeric" />
        <Field label="Date *" placeholder="YYYY-MM-DD" value={form.exam_date} onChangeText={(v) => update('exam_date', v)} />
        <View style={style.section}>
          <Field style={style.half} label="Blood Pressure" placeholder="120" value={form.bp} onChangeText={(v) => update('bp', v)} keyboardType="numeric" />
          <Field style={style.half} label="Heart Pressure" placeholder="80" value={form.hp} onChangeText={(v) => update('hp', v)} keyboardType="numeric" />
        </View>
        <View style={style.section}>
          <Field style={style.half} label="Weight (kg)" placeholder="58" value={form.wi} onChangeText={(v) => update('wi', v)} keyboardType="numeric" />
          <Field style={style.half} label="Temperature (°C)" placeholder="36.8" value={form.temp} onChangeText={(v) => update('temp', v)} keyboardType="numeric" />
        </View>
        {error ? <Text style={style.error}>{error}</Text> : null}
        <Button title="Save Examination" onPress={handleSave} loading={loading} />
      </Card>
    </Screen>
  );
}

const style = {
  section: { flexDirection: 'row' as const, justifyContent: 'space-between' as const },
  half: { width: '48%' as any },
  error: { color: Colors.danger, fontSize: 12, marginBottom: 8 },
};
