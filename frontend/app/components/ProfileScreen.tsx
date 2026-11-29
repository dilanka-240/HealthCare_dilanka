import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { clearSession, session } from '../state/session';
import { Routes } from '../navigation/routes';
import { colors as Colors } from '../theme/theme';
import { Avatar, Button, Card, Field, Screen, SectionTitle, go, initialsOf } from './ui';

export default function ProfileScreen({ navigation }: any) {
  const [notice, setNotice] = useState('');

  const handleLogout = () => {
    clearSession();
    go(navigation, Routes.Login);
  };

  return (
    <Screen
      navActive={3}
      navigation={navigation}
      header={
        <View style={headerStyle.wrap}>
          <View style={headerStyle.statusRow}>
            <Text style={headerStyle.statusText}>9:41</Text>
            <Text style={headerStyle.statusText}>100%</Text>
          </View>
          <View style={headerStyle.main}>
            <View style={headerStyle.titles}>
              <Text style={headerStyle.title}>Profile & Settings</Text>
              <Text style={headerStyle.subtitle}>{session.doctorName || 'Doctor'}</Text>
            </View>
            <Avatar initials={initialsOf(session.doctorName)} size={36} fill={Colors.white} textColor={Colors.primaryDark} />
          </View>
        </View>
      }>
      <Card style={style.profileCard}>
        <Avatar initials={initialsOf(session.doctorName)} size={56} fill={Colors.mint} textColor={Colors.primaryDark} />
        <View style={style.profileInfo}>
          <Text style={style.profileName}>{session.doctorName || 'Doctor'}</Text>
          <Text style={style.profileRole}>Doctor · {session.doctorId || '—'}</Text>
        </View>
        <TouchableOpacity style={style.editButton} onPress={() => setNotice('Profile editing is not available in this API version.')}>
          <Text style={style.editText}>Edit</Text>
        </TouchableOpacity>
      </Card>

      <SectionTitle title="Account Information" />
      <Card>
        <InfoRow label="Full Name" value={session.doctorName || '-'} />
        <InfoRow label="Doctor ID" value={session.doctorId || '-'} />
        <InfoRow label="Role" value="Doctor" />
        <InfoRow label="Server" value="10.0.2.2:8080" />
      </Card>

      <SectionTitle title="Security" />
      <Card>
        <Text style={style.securityTitle}>Change Password</Text>
        <Field label="Current Password" placeholder="••••••••" secureTextEntry />
        <Field label="New Password" placeholder="••••••••" secureTextEntry />
        <Button
          title="Change Password"
          kind="secondary"
          onPress={() => setNotice('Password changes are not available in this API version.')}
        />
        {notice ? <Text style={style.notice}>{notice}</Text> : null}
      </Card>

      <View style={style.logoutWrap}>
        <Button title="Log Out" kind="danger" onPress={handleLogout} />
      </View>
    </Screen>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={style.infoRow}>
      <Text style={style.infoLabel}>{label}</Text>
      <Text style={style.infoValue}>{value}</Text>
    </View>
  );
}

const headerStyle = {
  wrap: { backgroundColor: Colors.primary, paddingHorizontal: 20, paddingTop: 6, height: 96 },
  statusRow: { height: 24, flexDirection: 'row' as const, justifyContent: 'space-between' as const, alignItems: 'center' as const },
  statusText: { fontSize: 11, fontWeight: '600' as const, color: Colors.white },
  main: { flex: 1, flexDirection: 'row' as const, alignItems: 'center' as const, justifyContent: 'space-between' as const },
  titles: { flex: 1 },
  title: { fontSize: 20, fontWeight: '700' as const, color: Colors.white },
  subtitle: { fontSize: 12, color: Colors.mint, marginTop: 2 },
};

const style = {
  profileCard: { flexDirection: 'row' as const, alignItems: 'center' as const, marginBottom: 20 },
  profileInfo: { flex: 1, marginLeft: 12 },
  profileName: { fontSize: 17, fontWeight: '700' as const, color: Colors.text },
  profileRole: { fontSize: 12, color: Colors.muted, marginTop: 2 },
  editButton: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, borderWidth: 1, borderColor: Colors.primary },
  editText: { color: Colors.primary, fontSize: 12, fontWeight: '600' as const },
  infoRow: { flexDirection: 'row' as const, marginBottom: 10 },
  infoLabel: { width: 110, fontSize: 12, color: Colors.muted },
  infoValue: { flex: 1, fontSize: 13, fontWeight: '600' as const, color: Colors.text },
  securityTitle: { fontSize: 14, fontWeight: '700' as const, color: Colors.text, marginBottom: 12 },
  notice: { fontSize: 12, color: Colors.muted, marginTop: 10, textAlign: 'center' as const },
  logoutWrap: { marginTop: 20 },
};
