import React from 'react';
import { Text, View } from 'react-native';
import { Routes } from '../navigation/routes';
import { colors as Colors } from '../theme/theme';
import { Button, Card, Screen, go } from './ui';

export default function RecordSavedScreen({ navigation, route }: any) {
  const title = route?.params?.title || 'Record Saved';
  const message = route?.params?.message || 'The patient record has been updated successfully.';
  const summary: [string, string][] = route?.params?.summary || [
    ['Status', 'Saved successfully'],
  ];
  const patientNo = route?.params?.patientNo;

  return (
    <Screen
      header={<View style={style.topSpacer} />}
      contentStyle={style.content}>
      <View style={style.circle}>
        <Text style={style.check}>✓</Text>
      </View>
      <Text style={style.title}>{title}</Text>
      <Text style={style.message}>{message}</Text>

      <Card style={style.summary}>
        {summary.map(([label, value], index) => (
          <View key={`${label}-${index}`} style={style.row}>
            <Text style={style.label}>{label}</Text>
            <Text style={style.value}>{value}</Text>
          </View>
        ))}
      </Card>

      <Button
        title="View Patient"
        onPress={() => go(navigation, Routes.PatientInfo, { patientNo })}
      />
      <View style={style.spacer} />
      <Button title="Back to Home" kind="secondary" onPress={() => go(navigation, Routes.Home)} />
      <Text style={style.footer}>CareConnect</Text>
    </Screen>
  );
}

const style = {
  topSpacer: { height: 24 },
  content: { justifyContent: 'center' as const, flexGrow: 1 },
  circle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.primary,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    alignSelf: 'center' as const,
    marginBottom: 24,
  },
  check: { color: Colors.white, fontSize: 46, fontWeight: '700' as const },
  title: { fontSize: 24, fontWeight: '700' as const, color: Colors.text, textAlign: 'center' as const },
  message: { fontSize: 14, color: Colors.muted, textAlign: 'center' as const, marginTop: 8, marginBottom: 24 },
  summary: { marginBottom: 24 },
  row: { flexDirection: 'row' as const, marginBottom: 12 },
  label: { width: 90, fontSize: 12, color: Colors.muted },
  value: { flex: 1, fontSize: 13, fontWeight: '600' as const, color: Colors.text },
  spacer: { height: 12 },
  footer: { textAlign: 'center' as const, color: Colors.subtle, fontSize: 12, marginTop: 28 },
};
