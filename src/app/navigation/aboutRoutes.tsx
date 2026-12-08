import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  AboutScreen,
  LicensesScreen,
  PrivacyPolicyScreen,
  SupportScreen,
} from '../../features/about';
import type { RootStackParamList } from './types';

// Las pantallas de "about" reciben sus acciones por props: no conocen la
// navegación de la app. Aquí se conectan con las rutas.

type Props<Route extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  Route
>;

export function AboutRoute({ navigation }: Props<'About'>) {
  return (
    <AboutScreen
      onBack={navigation.goBack}
      onOpenSupport={() => navigation.navigate('Support')}
      onOpenPrivacy={() => navigation.navigate('PrivacyPolicy')}
      onOpenLicenses={() => navigation.navigate('Licenses')}
    />
  );
}

export function SupportRoute({ navigation }: Props<'Support'>) {
  return <SupportScreen onBack={navigation.goBack} />;
}

export function PrivacyPolicyRoute({ navigation }: Props<'PrivacyPolicy'>) {
  return <PrivacyPolicyScreen onBack={navigation.goBack} />;
}

export function LicensesRoute({ navigation }: Props<'Licenses'>) {
  return <LicensesScreen onBack={navigation.goBack} />;
}
