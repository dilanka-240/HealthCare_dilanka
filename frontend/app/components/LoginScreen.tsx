import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { login } from '../api/AuthApi';
import { setSession } from '../state/session';
import { Routes } from '../navigation/routes';
import { colors as Colors } from '../theme/theme';
import { Card, Button, Field, go } from './ui';

export default function LoginScreen({ navigation }: any) {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignIn = async () => {
    if (!id.trim() || !password) {
      setError('Enter your doctor ID and password.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const result = await login(id.trim(), password);
      setSession(result.id ?? id, result.name);
      go(navigation, Routes.Home);
    } catch (e: any) {
      setError(e?.message || 'Sign in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.brandBlock}>
          <View style={styles.brandMark}>
            <Text style={styles.brandLetter}>C</Text>
          </View>
          <Text style={styles.brandName}>CareConnect</Text>
          <Text style={styles.brandTagline}>Healthcare made simple</Text>
        </View>

        <Card style={styles.formCard}>
          <Text style={styles.heading}>Doctor Sign In</Text>
          <Text style={styles.subheading}>Sign in to access patient records</Text>

          <Field
            label="Doctor ID"
            placeholder="e.g. 1 (numeric doctor ID)"
            value={id}
            onChangeText={setId}
            keyboardType="default"
          />
          <Field
            label="Password"
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <View style={styles.rowBetween}>
            <TouchableOpacity
              style={styles.rememberRow}
              onPress={() => setRemember(!remember)}
              accessibilityLabel="Remember me">
              <View style={[styles.checkbox, remember && styles.checkboxOn]}>
                {remember ? <Text style={styles.checkMark}>✓</Text> : null}
              </View>
              <Text style={styles.rememberText}>Remember me</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => go(navigation, Routes.Profile)}
              accessibilityLabel="Forgot password?">
              <Text style={styles.link}>Forgot password?</Text>
            </TouchableOpacity>
          </View>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Button title="Sign In" onPress={handleSignIn} loading={loading} />
        </Card>

        <TouchableOpacity
          style={styles.requestRow}
          onPress={() => go(navigation, Routes.Profile)}
          accessibilityLabel="Request Access">
          <Text style={styles.requestText}>
            Need an account? <Text style={styles.link}>Request access</Text>
          </Text>
        </TouchableOpacity>

        <Text style={styles.footer}>CareConnect · Doctor Portal</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.bg },
  content: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  brandBlock: { alignItems: 'center', marginBottom: 32 },
  brandMark: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  brandLetter: { color: Colors.white, fontSize: 30, fontWeight: '700' },
  brandName: { fontSize: 22, fontWeight: '700', color: Colors.text },
  brandTagline: { fontSize: 13, color: Colors.muted, marginTop: 2 },
  formCard: { padding: 20 },
  heading: { fontSize: 20, fontWeight: '700', color: Colors.text },
  subheading: { fontSize: 13, color: Colors.muted, marginTop: 4, marginBottom: 22 },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 8,
  },
  rememberRow: { flexDirection: 'row', alignItems: 'center' },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxOn: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  checkMark: { color: Colors.white, fontSize: 12, fontWeight: '700' },
  rememberText: { fontSize: 13, color: Colors.muted, marginLeft: 8 },
  link: { fontSize: 13, fontWeight: '600', color: Colors.primary },
  error: { color: Colors.danger, fontSize: 12, marginBottom: 8 },
  requestRow: { alignItems: 'center', marginTop: 22 },
  requestText: { fontSize: 13, color: Colors.muted },
  footer: { textAlign: 'center', color: Colors.subtle, fontSize: 11, marginTop: 28 },
});
