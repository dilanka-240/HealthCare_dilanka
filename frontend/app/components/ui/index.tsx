import React from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, radius, shadow } from '../../theme/theme';
import { Routes } from '../../navigation/routes';

export function go(navigation: any, route: string, params?: any) {
  if (navigation && typeof navigation.navigate === 'function') {
    navigation.navigate(route, params);
  }
}

export function initialsOf(name?: string) {
  if (!name) return 'DR';
  return name
    .replace(/^Dr\.?\s*/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

type HeaderProps = {
  title: string;
  subtitle?: string;
  green?: boolean;
  back?: boolean;
  initials?: string;
  onBack?: () => void;
  onAvatar?: () => void;
};

export function AppHeader({
  title,
  subtitle,
  green = false,
  back = false,
  initials = 'DR',
  onBack,
  onAvatar,
}: HeaderProps) {
  return (
    <View style={[styles.header, green ? styles.headerGreen : styles.headerWhite]}>
      <StatusBar
        barStyle={green ? 'light-content' : 'dark-content'}
        backgroundColor={green ? colors.primary : colors.white}
      />
      <View style={styles.statusRow}>
        <Text style={[styles.statusText, green && styles.lightText]}>9:41</Text>
        <Text style={[styles.statusText, green && styles.lightText]}>100%</Text>
      </View>
      <View style={styles.headerMain}>
        {back && (
          <TouchableOpacity onPress={onBack} style={styles.backButton} accessibilityLabel="Back">
            <Text style={[styles.backText, green && styles.lightText]}>{'<'}</Text>
          </TouchableOpacity>
        )}
        <View style={[styles.headerTitles, back && styles.headerTitlesWithBack]}>
          <Text style={[styles.headerTitle, green && styles.lightText]} numberOfLines={1}>
            {title}
          </Text>
          {subtitle ? (
            <Text style={[styles.headerSubtitle, green && styles.lightSubtitle]} numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>
        <TouchableOpacity onPress={onAvatar} style={styles.headerAvatar} accessibilityLabel="Profile">
          <Text style={styles.headerAvatarText}>{initials}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

type NavProps = {
  active: number;
  navigation: any;
};

const navItems = [
  { label: 'Home', route: Routes.Home },
  { label: 'Patients', route: Routes.PatientList },
  { label: 'Records', route: Routes.PatientInfo },
  { label: 'Profile', route: Routes.Profile },
];

export function BottomNav({ active, navigation }: NavProps) {
  return (
    <View style={styles.bottomNav}>
      {navItems.map((item, index) => {
        const isActive = active === index;
        return (
          <TouchableOpacity
            key={item.label}
            style={styles.navItem}
            onPress={() => navigation.navigate(item.route)}
            accessibilityLabel={item.label}>
            <View style={[styles.navIcon, isActive ? styles.navIconActive : styles.navIconInactive]}>
              <View
                style={[
                  styles.navIconMark,
                  { backgroundColor: isActive ? colors.primary : colors.subtle },
                ]}
              />
            </View>
            <Text style={[styles.navText, isActive && styles.navTextActive]}>{item.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export function Screen({
  header,
  children,
  navActive,
  navigation,
  contentStyle,
}: {
  header: React.ReactNode;
  children: React.ReactNode;
  navActive?: number;
  navigation?: any;
  contentStyle?: any;
}) {
  return (
    <View style={styles.screen}>
      {header}
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.screenContent,
          navActive !== undefined && styles.screenContentWithNav,
          contentStyle,
        ]}>
        {children}
      </ScrollView>
      {navActive !== undefined && navigation ? (
        <BottomNav active={navActive} navigation={navigation} />
      ) : null}
    </View>
  );
}

export function Card({ children, style }: { children: React.ReactNode; style?: any }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

type FieldProps = {
  label?: string;
  placeholder?: string;
  value?: string;
  onChangeText?: (value: string) => void;
  secureTextEntry?: boolean;
  multiline?: boolean;
  keyboardType?: 'default' | 'numeric' | 'email-address' | 'phone-pad';
  editable?: boolean;
  style?: any;
};

export function Field({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  multiline,
  keyboardType = 'default',
  editable = true,
  style,
}: FieldProps) {
  return (
    <View style={[styles.fieldWrap, style]}>
      {label ? <Text style={styles.fieldLabel}>{label}</Text> : null}
      <TextInput
        style={[styles.input, multiline && styles.inputMultiline]}
        placeholder={placeholder}
        placeholderTextColor={colors.subtle}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        multiline={multiline}
        keyboardType={keyboardType}
        editable={editable}
      />
    </View>
  );
}

type ButtonProps = {
  title: string;
  onPress?: () => void;
  kind?: 'primary' | 'secondary' | 'danger' | 'muted';
  disabled?: boolean;
  loading?: boolean;
};

export function Button({ title, onPress, kind = 'primary', disabled, loading }: ButtonProps) {
  const fill =
    kind === 'secondary'
      ? styles.buttonSecondary
      : kind === 'danger'
        ? styles.buttonDanger
        : kind === 'muted'
          ? styles.buttonMuted
          : styles.buttonPrimary;
  const textColor =
    kind === 'secondary' ? colors.primary : kind === 'danger' ? colors.danger : kind === 'muted' ? colors.muted : colors.white;

  return (
    <TouchableOpacity
      style={[styles.button, fill, disabled && styles.buttonDisabled]}
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityLabel={title}>
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text style={[styles.buttonText, { color: textColor }]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

export function Pill({
  label,
  active = false,
  onPress,
}: {
  label: string;
  active?: boolean;
  onPress?: () => void;
}) {
  return (
    <TouchableOpacity
      style={[styles.pill, active ? styles.pillActive : styles.pillInactive]}
      onPress={onPress}
      accessibilityLabel={label}>
      <Text style={[styles.pillText, active ? styles.pillTextActive : styles.pillTextInactive]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export function Avatar({
  initials,
  size = 32,
  fill = colors.primaryLight,
  textColor = colors.primary,
}: {
  initials: string;
  size?: number;
  fill?: string;
  textColor?: string;
}) {
  return (
    <View style={[styles.avatar, { width: size, height: size, borderRadius: size / 2, backgroundColor: fill }]}>
      <Text style={[styles.avatarText, { color: textColor, fontSize: size * 0.4 }]}>{initials}</Text>
    </View>
  );
}

export function PatientBar({
  patientNo,
  name,
  sex,
  navigation,
}: {
  patientNo?: string | number;
  name?: string;
  sex?: string;
  navigation?: any;
}) {
  return (
    <TouchableOpacity
      style={[styles.card, styles.patientBar]}
      onPress={() => go(navigation, Routes.PatientSearch)}
      accessibilityLabel="Change patient">
      <Avatar
        initials={initialsOf(name || 'Patient')}
        size={32}
        fill={colors.mint}
        textColor={colors.primaryDark}
      />
      <View style={styles.patientBarInfo}>
        <Text style={styles.patientBarName}>{name || 'Select a patient'}</Text>
        <Text style={styles.patientBarSub}>
          {patientNo !== undefined ? `Patient #${patientNo}` : 'Patient record'}
          {sex ? ` · ${sex}` : ''}
        </Text>
      </View>
      <Text style={styles.patientBarAction}>Change</Text>
    </TouchableOpacity>
  );
}

export function SectionTitle({
  title,
  action,
  onAction,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.sectionRow}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action ? (
        <TouchableOpacity onPress={onAction}>
          <Text style={styles.sectionAction}>{action}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

export function Loading({ label = 'Loading...' }: { label?: string }) {
  return (
    <View style={styles.loading}>
      <ActivityIndicator color={colors.primary} />
      <Text style={styles.loadingText}>{label}</Text>
    </View>
  );
}

export function Divider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  screenContent: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 24 },
  screenContentWithNav: { paddingBottom: 28 },
  header: {
    height: 96,
    paddingHorizontal: 20,
    paddingTop: 6,
  },
  headerGreen: { backgroundColor: colors.primary },
  headerWhite: { backgroundColor: colors.white, borderBottomWidth: 1, borderBottomColor: colors.border },
  statusRow: {
    height: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusText: { fontSize: 11, fontWeight: '600', color: colors.text },
  lightText: { color: colors.white },
  lightSubtitle: { color: colors.mint },
  headerMain: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  backButton: { width: 28, alignItems: 'center', justifyContent: 'center' },
  backText: { fontSize: 26, fontWeight: '700', color: colors.text },
  headerTitles: { flex: 1, paddingRight: 44 },
  headerTitlesWithBack: { paddingLeft: 6 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: colors.text },
  headerSubtitle: { fontSize: 12, color: colors.muted, marginTop: 2 },
  headerAvatar: {
    position: 'absolute',
    right: 0,
    top: 38,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.mint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerAvatarText: { color: colors.primaryDark, fontSize: 11, fontWeight: '700' },
  bottomNav: {
    height: 68,
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  navIcon: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  navIconActive: { backgroundColor: colors.primaryLight },
  navIconInactive: { backgroundColor: '#F1F5F9' },
  navIconMark: { width: 8, height: 8, borderRadius: 2 },
  navText: { fontSize: 10, marginTop: 4, color: colors.subtle },
  navTextActive: { color: colors.primary, fontWeight: '700' },
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    ...shadow,
  },
  fieldWrap: { marginBottom: 12 },
  fieldLabel: { fontSize: 12, fontWeight: '600', color: colors.muted, marginBottom: 6 },
  input: {
    height: 46,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    paddingHorizontal: 14,
    fontSize: 14,
    color: colors.text,
  },
  inputMultiline: { height: 90, paddingTop: 12, textAlignVertical: 'top' },
  button: {
    height: 50,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPrimary: { backgroundColor: colors.primary },
  buttonSecondary: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.primary },
  buttonDanger: { backgroundColor: colors.dangerLight, borderWidth: 1, borderColor: colors.dangerBorder },
  buttonMuted: { backgroundColor: '#F1F5F9' },
  buttonDisabled: { opacity: 0.55 },
  buttonText: { fontSize: 15, fontWeight: '700' },
  pill: {
    height: 32,
    borderRadius: radius.pill,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillActive: { backgroundColor: colors.primary },
  pillInactive: { backgroundColor: '#F1F5F9' },
  pillText: { fontSize: 12, fontWeight: '600' },
  pillTextActive: { color: colors.white },
  pillTextInactive: { color: colors.muted },
  avatar: { alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontWeight: '700' },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  sectionAction: { fontSize: 12, fontWeight: '600', color: colors.primary },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 40 },
  loadingText: { color: colors.muted, fontSize: 13, marginTop: 10 },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: 12 },
  patientBar: { flexDirection: 'row', alignItems: 'center', padding: 12, marginBottom: 16 },
  patientBarInfo: { flex: 1, marginLeft: 12 },
  patientBarName: { fontSize: 14, fontWeight: '600', color: colors.text },
  patientBarSub: { fontSize: 11, color: colors.subtle, marginTop: 2 },
  patientBarAction: { fontSize: 12, fontWeight: '600', color: colors.primary },
});
