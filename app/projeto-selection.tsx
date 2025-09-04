import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { 
  AntitabagismoIcon,
  AlcoolicosIcon,
  SaudeIcon,
  NotificacaoIcon,
  EducacaoIcon,
  FinanceiroIcon,
  CidadaoIcon
} from '../components/CustomIcons';

export default function ProjetoSelectionScreen() {
  const router = useRouter();

  const handleAntitabagismoPress = () => {
    router.replace('/(tabs)');
  };

  const handleCidadaoPress = () => {
    router.replace('/cidadao-area');
  };

  const handleAlcoolicosPress = () => {
    // Implementar navegação para Alcoólicos Anônimos
    alert('Funcionalidade Alcoólicos Anônimos em desenvolvimento');
  };

  const handleSaudePress = () => {
    // Implementar navegação para Saúde
    alert('Funcionalidade Saúde em desenvolvimento');
  };

  const handleNotificacaoPress = () => {
    // Implementar navegação para Notificação
    alert('Funcionalidade Notificação em desenvolvimento');
  };

  const handleEducacaoPress = () => {
    // Implementar navegação para Educação
    alert('Funcionalidade Educação em desenvolvimento');
  };

  const handleFinanceiroPress = () => {
    // Implementar navegação para Financeiro
    alert('Funcionalidade Financeiro em desenvolvimento');
  };

  const services = [
    {
      id: 'antitabagismo',
      title: 'Antitabagismo',
      description: 'Programa para parar de fumar',
      icon: AntitabagismoIcon,
      color: '#EF4444',
      bgColor: '#FEF2F2',
      onPress: handleAntitabagismoPress,
    },
    {
      id: 'alcoolicos',
      title: 'Alcoólicos Anônimos',
      description: 'Apoio e recuperação',
      icon: AlcoolicosIcon,
      color: '#8B5CF6',
      bgColor: '#F3E8FF',
      onPress: handleAlcoolicosPress,
    },
    {
      id: 'saude',
      title: 'Saúde',
      description: 'Cuidados médicos e bem-estar',
      icon: SaudeIcon,
      color: '#10B981',
      bgColor: '#ECFDF5',
      onPress: handleSaudePress,
    },
    {
      id: 'notificacao',
      title: 'Notificação',
      description: 'Alertas e lembretes',
      icon: NotificacaoIcon,
      color: '#F59E0B',
      bgColor: '#FFFBEB',
      onPress: handleNotificacaoPress,
    },
    {
      id: 'educacao',
      title: 'Educação',
      description: 'Cursos e aprendizado',
      icon: EducacaoIcon,
      color: '#3B82F6',
      bgColor: '#EFF6FF',
      onPress: handleEducacaoPress,
    },
    {
      id: 'financeiro',
      title: 'Financeiro',
      description: 'Gestão financeira pessoal',
      icon: FinanceiroIcon,
      color: '#059669',
      bgColor: '#ECFDF5',
      onPress: handleFinanceiroPress,
    },
    {
      id: 'cidadao',
      title: 'Área do Cidadão',
      description: 'Serviços públicos',
      icon: CidadaoIcon,
      color: '#6366F1',
      bgColor: '#EEF2FF',
      onPress: handleCidadaoPress,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Bem-vindo!</Text>
          <Text style={styles.subtitle}>
            Escolha o serviço que deseja acessar
          </Text>
        </View>

        {/* Services Grid */}
        <View style={styles.servicesGrid}>
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <TouchableOpacity
                key={service.id}
                style={[
                  styles.serviceCard,
                  { backgroundColor: service.bgColor },
                  index === services.length - 1 && services.length % 2 === 1 
                    ? styles.fullWidthCard 
                    : null
                ]}
                onPress={service.onPress}
                activeOpacity={0.8}
              >
                <View style={[styles.iconContainer, { backgroundColor: service.color }]}>
                  <IconComponent size={28} color="#FFFFFF" />
                </View>
                
                <View style={styles.serviceInfo}>
                  <Text style={styles.serviceTitle}>{service.title}</Text>
                  <Text style={styles.serviceDescription}>
                    {service.description}
                  </Text>
                </View>

                <View style={styles.arrowContainer}>
                  <Text style={[styles.arrow, { color: service.color }]}>→</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Conectando você aos melhores serviços
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 32,
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 24,
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    paddingTop: 24,
    gap: 16,
  },
  serviceCard: {
    width: '47%',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.1)',
    minHeight: 140,
    justifyContent: 'space-between',
  },
  fullWidthCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 100,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 6,
    lineHeight: 24,
  },
  serviceDescription: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 20,
    marginBottom: 12,
  },
  arrowContainer: {
    alignSelf: 'flex-end',
    marginTop: 8,
  },
  arrow: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#94A3B8',
    fontStyle: 'italic',
    textAlign: 'center',
  },
});

