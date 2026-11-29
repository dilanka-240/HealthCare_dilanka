import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { getPatientInfo, getPatients } from '../api/PatientApi';
import { Patient, PatientInfo } from '../types';
import { session } from '../state/session';
import { Routes } from '../navigation/routes';
import { colors as Colors } from '../theme/theme';
import { Avatar, Card, Divider, Screen, SectionTitle, go, initialsOf } from './ui';

type Props = { navigation: any };

export default function HomeScreen({ navigation }: Props) {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [counts, setCounts] = useState({ exams: 0, treatments: 0, investigations: 0 });

  useEffect(() => {
    let mounted = true;
    getPatients()
      .then((list) => {
        if (!mounted) return;
        const safe = Array.isArray(list) ? list : [];
        setPatients(safe);
        if (safe[0]?.no !== undefined) {
          getPatientInfo(safe[0].no)
            .then((info: PatientInfo) => {
              if (!mounted) return;
              setCounts({
                exams: info.examination?.length || 0,
                treatments: info.treatment?.length || 0,
                investigations: info.investigation?.length || 0,
              });
            })
            .catch(() => undefined);
        }
      })
      .catch(() => undefined);
    return () => {
      mounted = false;
    };
  }, []);

  const stats = [
    { label: 'Patients', value: String(patients.length), color: Colors.primary, bg: Colors.primaryLight, route: Routes.PatientList },
    { label: 'Examinations', value: String(counts.exams), color: Colors.info, bg: Colors.infoLight, route: Routes.PatientInfo },
    { label: 'Treatments', value: String(counts.treatments), color: Colors.violet, bg: Colors.violetLight, route: Routes.PatientInfo },
    { label: 'Investigations', value: String(counts.investigations), color: Colors.warning, bg: Colors.warningLight, route: Routes.PatientInfo },
  ];

  const actions = [
    { label: 'Search Patient', route: Routes.PatientSearch },
    { label: 'Create Patient', route: Routes.CreatePatient },
    { label: 'Add Examination', route: Routes.AddExamination },
    { label: 'Add Treatment', route: Routes.AddTreatment },
  ];

  return (
    <Screen
      navActive={0}
      navigation={navigation}
      header={
        <View style={headerStyles.wrap}>
          <View style={headerStyles.statusRow}>
            <Text style={headerStyles.statusText}>9:41</Text>
            <Text style={headerStyles.statusText}>100%</Text>
          </View>
          <View style={headerStyles.main}>
            <View style={headerStyles.titles}>
              <Text style={headerStyles.greeting}>Good morning, {session.doctorName.split(' ')[0]}</Text>
              <Text style={headerStyles.subtitle}>Here is your clinic overview</Text>
            </View>
            <TouchableOpacity
              style={headerStyles.avatar}
              onPress={() => go(navigation, Routes.Profile)}
              accessibilityLabel="Profile">
              <Text style={headerStyles.avatarText}>{initialsOf(session.doctorName)}</Text>
            </TouchableOpacity>
          </View>
        </View>
      }>
      <SectionTitle title="Overview" action="Today" onAction={() => undefined} />
      <View style={style.grid}>
        {stats.map((stat) => (
          <TouchableOpacity
            key={stat.label}
            style={style.statCard}
            onPress={() => go(navigation, stat.route, stat.route === Routes.PatientInfo && patients[0] ? { patientNo: patients[0].no } : undefined)}>
            <View style={[style.statIcon, { backgroundColor: stat.bg }]}>
              <Text style={[style.statIconText, { color: stat.color }]}>●</Text>
            </View>
            <Text style={style.statLabel}>{stat.label}</Text>
            <Text style={style.statValue}>{stat.value}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <SectionTitle title="Quick Actions" />
      <View style={style.grid}>
        {actions.map((action) => (
          <TouchableOpacity
            key={action.label}
            style={style.actionCard}
            onPress={() => go(navigation, action.route, patients[0] ? { patientNo: patients[0].no } : undefined)}>
            <View style={style.actionIcon}>
              <Text style={style.actionIconText}>+</Text>
            </View>
            <Text style={style.actionLabel}>{action.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <SectionTitle title="Recent Patients" action="View all" onAction={() => go(navigation, Routes.PatientList)} />
      {patients.length === 0 ? (
        <Card>
          <Text style={style.empty}>No patients yet. Create a patient to get started.</Text>
        </Card>
      ) : (
        patients.slice(0, 2).map((patient) => (
          <TouchableOpacity
            key={String(patient.no)}
            style={style.recentCard}
            onPress={() => go(navigation, Routes.PatientInfo, { patientNo: patient.no })}>
            <Avatar initials={initialsOf(patient.name)} fill={Colors.primaryLight} textColor={Colors.primary} />
            <View style={style.recentInfo}>
              <Text style={style.recentName}>{patient.name}</Text>
              <Text style={style.recentSub}>
                Patient #{patient.no} · {patient.sex || 'N/A'}
              </Text>
            </View>
            <Text style={style.arrow}>›</Text>
          </TouchableOpacity>
        ))
      )}
      <Divider />
      <Text style={style.note}>Data is loaded live from the CareConnect server.</Text>
    </Screen>
  );
}

const headerStyles = {
  wrap: { backgroundColor: Colors.primary, paddingHorizontal: 20, paddingTop: 6, height: 96 },
  statusRow: { height: 24, flexDirection: 'row' as const, justifyContent: 'space-between' as const, alignItems: 'center' as const },
  statusText: { fontSize: 11, fontWeight: '600' as const, color: Colors.white },
  main: { flex: 1, flexDirection: 'row' as const, alignItems: 'center' as const },
  titles: { flex: 1, paddingRight: 44 },
  greeting: { fontSize: 20, fontWeight: '700' as const, color: Colors.white },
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
  grid: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, justifyContent: 'space-between' as const, marginBottom: 24 },
  statCard: {
    width: '48%' as any,
    backgroundColor: Colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 12,
  },
  statIcon: { width: 28, height: 28, borderRadius: 8, alignItems: 'center' as const, justifyContent: 'center' as const },
  statIconText: { fontSize: 12 },
  statLabel: { fontSize: 12, fontWeight: '600' as const, color: Colors.muted, marginTop: 10 },
  statValue: { fontSize: 28, fontWeight: '700' as const, color: Colors.text },
  actionCard: {
    width: '48%' as any,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: Colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 12,
  },
  actionIcon: { width: 28, height: 28, borderRadius: 14, backgroundColor: Colors.primaryLight, alignItems: 'center' as const, justifyContent: 'center' as const },
  actionIconText: { color: Colors.primary, fontSize: 18, fontWeight: '700' as const },
  actionLabel: { fontSize: 13, fontWeight: '600' as const, color: Colors.text, marginLeft: 10, flexShrink: 1 },
  recentCard: { flexDirection: 'row' as const, alignItems: 'center' as const, backgroundColor: Colors.white, borderRadius: 14, borderWidth: 1, borderColor: Colors.border, paddingVertical: 12, paddingHorizontal: 14, marginBottom: 10 },
  recentInfo: { flex: 1, marginLeft: 12 },
  recentName: { fontSize: 14, fontWeight: '600' as const, color: Colors.text },
  recentSub: { fontSize: 11, color: Colors.subtle, marginTop: 2 },
  arrow: { fontSize: 18, color: Colors.subtle },
  empty: { fontSize: 13, color: Colors.muted, textAlign: 'center' as const },
  note: { fontSize: 11, color: Colors.subtle, textAlign: 'center' as const, marginTop: 12 },
};
