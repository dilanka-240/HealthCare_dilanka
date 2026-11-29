import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { getPatientInfo } from '../api/PatientApi';
import { PatientInfo, Examination, Treatment, Investigation } from '../types';
import { session } from '../state/session';
import { Routes } from '../navigation/routes';
import { colors as Colors } from '../theme/theme';
import { Avatar, Button, Card, Divider, Loading, Pill, Screen, go, initialsOf } from './ui';

type Props = {
  navigation?: any;
  route?: { params?: { patientNo?: string | number; patient?: PatientInfo } };
};

const tabs = ['Examinations', 'Treatments', 'Investigations'];

export default function ShowPatientInfo({ navigation, route }: Props) {
  const patientNo = route?.params?.patientNo;
  const [info, setInfo] = useState<PatientInfo | null>(route?.params?.patient || null);
  const [tab, setTab] = useState(0);
  const [loading, setLoading] = useState(Boolean(patientNo));
  const [error, setError] = useState('');

  useEffect(() => {
    if (patientNo === undefined || patientNo === null || patientNo === '') {
      setLoading(false);
      return;
    }
    let mounted = true;
    setLoading(true);
    getPatientInfo(patientNo)
      .then((data) => {
        if (mounted) setInfo(data);
      })
      .catch((e) => {
        if (mounted) setError(e?.message || 'Could not load patient information.');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [patientNo]);

  const header = (
    <View style={headerStyle.wrap}>
      <View style={headerStyle.statusRow}>
        <Text style={headerStyle.statusText}>9:41</Text>
        <Text style={headerStyle.statusText}>100%</Text>
      </View>
      <View style={headerStyle.main}>
        <TouchableOpacity style={headerStyle.back} onPress={() => go(navigation, Routes.PatientList)} accessibilityLabel="Back">
          <Text style={headerStyle.backText}>{'<'}</Text>
        </TouchableOpacity>
        <View style={headerStyle.titles}>
          <Text style={headerStyle.title}>Patient #{patientNo ?? (info as any)?.no ?? ''}</Text>
          <Text style={headerStyle.subtitle}>
            {info?.name || 'Patient details'}
            {info?.sex ? ` · ${info.sex}` : ''}
          </Text>
        </View>
        <TouchableOpacity style={headerStyle.avatar} onPress={() => go(navigation, Routes.Profile)} accessibilityLabel="Profile">
          <Text style={headerStyle.avatarText}>{initialsOf(session.doctorName)}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) {
    return (
      <Screen navActive={2} navigation={navigation} header={header}>
        <Loading label="Loading patient..." />
      </Screen>
    );
  }

  if (!info) {
    return (
      <Screen navActive={2} navigation={navigation} header={header}>
        <Card>
          <Text style={style.emptyTitle}>No patient selected</Text>
          <Text style={style.emptyText}>Search for a patient to view their records.</Text>
        </Card>
        <Button title="Find Patient" onPress={() => go(navigation, Routes.PatientSearch)} />
      </Screen>
    );
  }

  const hasAllergy = Boolean(info.allergies && info.allergies.trim());

  return (
    <Screen navActive={2} navigation={navigation} header={header}>
      {error ? <Text style={style.error}>{error}</Text> : null}

      <Card style={style.personalCard}>
        <Avatar initials={initialsOf(info.name)} size={52} fill={Colors.mint} textColor={Colors.primaryDark} />
        <View style={style.personalMain}>
          <Text style={style.patientName}>{info.name}</Text>
          <Text style={style.patientNumber}>Patient #{patientNo ?? (info as any)?.no}</Text>
        </View>
        {info.sex ? (
          <View style={style.sexBadge}>
            <Text style={style.sexText}>{info.sex.toUpperCase()}</Text>
          </View>
        ) : null}
        <Divider />
        <InfoRow label="Birthday" value={info.birthday || '-'} />
        <InfoRow label="Occupation" value={info.occupation || '-'} />
        <InfoRow label="Allergies" value={info.allergies || 'None'} danger={hasAllergy} />
      </Card>

      <View style={style.tabs}>
        {tabs.map((label, index) => (
          <Pill key={label} label={label} active={tab === index} onPress={() => setTab(index)} />
        ))}
      </View>

      {tab === 0 ? (
        <RecordList<Examination>
          records={info.examination || []}
          empty="No examinations recorded."
          titleOf={(item) => `Examination #${item.examId ?? item.exam_id ?? ''}`}
          dateOf={(item) => item.exam_date || ''}
          fieldsOf={(item) => [
            ['BP', String(item.bp ?? '-')],
            ['HP', String(item.hp ?? '-')],
            ['Weight', String(item.wi ?? '-')],
            ['Temp', String(item.temp ?? '-')],
          ]}
          onPress={(item) =>
            go(navigation, Routes.UpdateExamination, {
              patientNo,
              exam: item,
            })
          }
        />
      ) : null}

      {tab === 1 ? (
        <RecordList<Treatment>
          records={info.treatment || []}
          empty="No treatments recorded."
          titleOf={(item) => `Treatment #${item.treatId ?? item.treat_id ?? ''}`}
          dateOf={(item) => item.treat_date || ''}
          fieldsOf={(item) => [['Details', item.treat_details || '-']]}
          onPress={(item) =>
            go(navigation, Routes.UpdateTreatment, { patientNo, treatment: item })
          }
        />
      ) : null}

      {tab === 2 ? (
        <RecordList<Investigation>
          records={info.investigation || []}
          empty="No investigations recorded."
          titleOf={(item) => `Investigation #${item.invId ?? item.inv_id ?? ''}`}
          dateOf={(item) => item.inv_date || ''}
          fieldsOf={(item) => [
            ['Details', item.inv_details || '-'],
            ['Results', item.results || '-'],
          ]}
          onPress={(item) =>
            go(navigation, Routes.UpdateInvestigation, { patientNo, investigation: item })
          }
        />
      ) : null}

      <Button
        title={
          tab === 0
            ? 'Add Examination'
            : tab === 1
              ? 'Add Treatment'
              : 'Add Investigation'
        }
        onPress={() =>
          go(
            navigation,
            tab === 0 ? Routes.AddExamination : tab === 1 ? Routes.AddTreatment : Routes.AddInvestigation,
            { patientNo },
          )
        }
      />
    </Screen>
  );
}

function InfoRow({ label, value, danger }: { label: string; value: string; danger?: boolean }) {
  return (
    <View style={style.infoRow}>
      <Text style={style.infoLabel}>{label}</Text>
      <Text style={[style.infoValue, danger && style.infoDanger]}>{value}</Text>
    </View>
  );
}

function RecordList<T>({
  records,
  empty,
  titleOf,
  dateOf,
  fieldsOf,
  onPress,
}: {
  records: T[];
  empty: string;
  titleOf: (item: T) => string;
  dateOf: (item: T) => string;
  fieldsOf: (item: T) => [string, string][];
  onPress: (item: T) => void;
}) {
  if (records.length === 0) {
    return (
      <Card style={style.emptyCard}>
        <Text style={style.emptyText}>{empty}</Text>
      </Card>
    );
  }
  return (
    <View style={style.records}>
      {records.map((item, index) => (
        <TouchableOpacity
          key={String(index)}
          style={style.recordCard}
          onPress={() => onPress(item)}>
          <View style={style.recordHead}>
            <Text style={style.recordTitle}>{titleOf(item)}</Text>
            <Text style={style.recordDate}>{dateOf(item)}</Text>
          </View>
          <Divider />
          <View style={style.recordGrid}>
            {fieldsOf(item).map(([label, value]) => (
              <View key={label} style={style.recordField}>
                <Text style={style.recordLabel}>{label}</Text>
                <Text style={style.recordValue} numberOfLines={2}>
                  {value}
                </Text>
              </View>
            ))}
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const headerStyle = {
  wrap: { backgroundColor: Colors.primary, paddingHorizontal: 20, paddingTop: 6, height: 96 },
  statusRow: { height: 24, flexDirection: 'row' as const, justifyContent: 'space-between' as const, alignItems: 'center' as const },
  statusText: { fontSize: 11, fontWeight: '600' as const, color: Colors.white },
  main: { flex: 1, flexDirection: 'row' as const, alignItems: 'center' as const },
  back: { width: 28, alignItems: 'center' as const },
  backText: { fontSize: 26, fontWeight: '700' as const, color: Colors.white },
  titles: { flex: 1, paddingRight: 40, paddingLeft: 6 },
  title: { fontSize: 20, fontWeight: '700' as const, color: Colors.white },
  subtitle: { fontSize: 12, color: Colors.mint, marginTop: 2 },
  avatar: {
    position: 'absolute' as const,
    right: 0,
    top: 38,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.white,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  avatarText: { color: Colors.primaryDark, fontSize: 11, fontWeight: '700' as const },
};

const style = {
  error: { color: Colors.danger, fontSize: 12, marginBottom: 10 },
  personalCard: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, alignItems: 'center' as const, marginBottom: 20 },
  personalMain: { marginLeft: 12, flex: 1 },
  patientName: { fontSize: 18, fontWeight: '700' as const, color: Colors.text },
  patientNumber: { fontSize: 12, color: Colors.muted, marginTop: 2 },
  sexBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999, backgroundColor: Colors.primaryLight },
  sexText: { fontSize: 10, fontWeight: '700' as const, color: Colors.primary },
  infoRow: { flexDirection: 'row' as const, width: '100%' as any, marginBottom: 6 },
  infoLabel: { width: 96, fontSize: 12, fontWeight: '600' as const, color: Colors.muted },
  infoValue: { flex: 1, fontSize: 13, fontWeight: '600' as const, color: Colors.text },
  infoDanger: { color: Colors.danger },
  tabs: { flexDirection: 'row' as const, justifyContent: 'space-between' as const, marginBottom: 16 },
  records: { marginBottom: 16 },
  recordCard: { backgroundColor: Colors.white, borderRadius: 14, borderWidth: 1, borderColor: Colors.border, padding: 14, marginBottom: 12 },
  recordHead: { flexDirection: 'row' as const, justifyContent: 'space-between' as const, alignItems: 'center' as const },
  recordTitle: { fontSize: 14, fontWeight: '700' as const, color: Colors.text },
  recordDate: { fontSize: 11, color: Colors.subtle },
  recordGrid: { flexDirection: 'row' as const, flexWrap: 'wrap' as const },
  recordField: { width: '48%' as any, marginTop: 8 },
  recordLabel: { fontSize: 11, color: Colors.muted },
  recordValue: { fontSize: 13, fontWeight: '700' as const, color: Colors.text, marginTop: 2 },
  emptyCard: { alignItems: 'center' as const, marginBottom: 16 },
  emptyTitle: { fontSize: 16, fontWeight: '700' as const, color: Colors.text, textAlign: 'center' as const },
  emptyText: { fontSize: 13, color: Colors.muted, textAlign: 'center' as const, marginTop: 4 },
};
