import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { 
  ArrowLeft, 
  FileText, 
  AlertTriangle, 
  Heart, 
  Newspaper, 
  Calendar,
  Stethoscope,
  Building,
  Droplets,
  Hammer,
  Shield
} from 'lucide-react-native';

export default function CidadaoAreaScreen() {
  const router = useRouter();

  const handleBackPress = () => {
    router.replace('/projeto-selection');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={handleBackPress}
          >
            <ArrowLeft size={24} color="#3B82F6" />
          </TouchableOpacity>
          
          <View style={styles.headerContent}>
            <Text style={styles.title}>Área do Cidadão</Text>
            <Text style={styles.subtitle}>
              Acesse os serviços públicos da sua cidade
            </Text>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Acesso a Exames */}
          <TouchableOpacity style={styles.serviceCard}>
            <View style={[styles.serviceIcon, { backgroundColor: '#EFF6FF' }]}>
              <FileText size={24} color="#3B82F6" />
            </View>
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceTitle}>Acesso a Exames</Text>
              <Text style={styles.serviceDescription}>
                Consulte e baixe seus exames médicos
              </Text>
            </View>
            <View style={styles.serviceArrow}>
              <Text style={styles.arrow}>→</Text>
            </View>
          </TouchableOpacity>

          {/* Denúncia de Irregularidades */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Denúncia de Irregularidades</Text>
            <Text style={styles.sectionSubtitle}>
              Reporte problemas por setor
            </Text>
            
            <View style={styles.denunciaGrid}>
              <TouchableOpacity style={[styles.denunciaCard, { borderLeftColor: '#EF4444' }]}>
                <Heart size={20} color="#EF4444" />
                <Text style={styles.denunciaText}>Saúde</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.denunciaCard, { borderLeftColor: '#F59E0B' }]}>
                <Building size={20} color="#F59E0B" />
                <Text style={styles.denunciaText}>Infraestrutura</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.denunciaCard, { borderLeftColor: '#10B981' }]}>
                <Droplets size={20} color="#10B981" />
                <Text style={styles.denunciaText}>Dengue</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.denunciaCard, { borderLeftColor: '#8B5CF6' }]}>
                <Hammer size={20} color="#8B5CF6" />
                <Text style={styles.denunciaText}>Obras</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.denunciaCard, { borderLeftColor: '#6B7280' }]}>
                <Shield size={20} color="#6B7280" />
                <Text style={styles.denunciaText}>Segurança</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.denunciaCard, { borderLeftColor: '#3B82F6' }]}>
                <AlertTriangle size={20} color="#3B82F6" />
                <Text style={styles.denunciaText}>Outros</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Carteira da Saúde */}
          <TouchableOpacity style={styles.serviceCard}>
            <View style={[styles.serviceIcon, { backgroundColor: '#F0FDF4' }]}>
              <Stethoscope size={24} color="#22C55E" />
            </View>
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceTitle}>Carteira da Saúde</Text>
              <Text style={styles.serviceDescription}>
                Anamnese, medicações, comorbidades e alergias
              </Text>
            </View>
            <View style={styles.serviceArrow}>
              <Text style={styles.arrow}>→</Text>
            </View>
          </TouchableOpacity>

          {/* Notícias e Avisos */}
          <TouchableOpacity style={styles.serviceCard}>
            <View style={[styles.serviceIcon, { backgroundColor: '#FEF3C7' }]}>
              <Newspaper size={24} color="#F59E0B" />
            </View>
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceTitle}>Notícias e Avisos</Text>
              <Text style={styles.serviceDescription}>
                Informações importantes da cidade
              </Text>
            </View>
            <View style={styles.serviceArrow}>
              <Text style={styles.arrow}>→</Text>
            </View>
          </TouchableOpacity>

          {/* Agendamento de Serviços */}
          <TouchableOpacity style={styles.serviceCard}>
            <View style={[styles.serviceIcon, { backgroundColor: '#F3E8FF' }]}>
              <Calendar size={24} color="#8B5CF6" />
            </View>
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceTitle}>Agendamento de Serviços</Text>
              <Text style={styles.serviceDescription}>
                Agende consultas médicas por especialidade
              </Text>
            </View>
            <View style={styles.serviceArrow}>
              <Text style={styles.arrow}>→</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 16,
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
  },
  headerContent: {
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  content: {
    padding: 20,
    gap: 24,
  },
  serviceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  serviceIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  serviceDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  serviceArrow: {
    marginLeft: 12,
  },
  arrow: {
    fontSize: 20,
    color: '#9CA3AF',
    fontWeight: 'bold',
  },
  sectionContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 16,
  },
  denunciaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  denunciaCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderLeftWidth: 4,
    minWidth: '45%',
    flex: 1,
  },
  denunciaText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
});

