import { ThemedText } from '@/components/themed-text';
import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import { LinearGradient } from 'expo-linear-gradient';
import * as Linking from 'expo-linking';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AboutScreen() {
  const [showPrivacy, setShowPrivacy] = useState(false);
  const appVersion = Constants.expoConfig?.version || '1.0.0';

  if (showPrivacy) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setShowPrivacy(false)} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color="#0A7B4C" />
          </TouchableOpacity>
          <ThemedText style={styles.headerTitle}>Gizlilik Politikası</ThemedText>
          <View style={{ width: 40 }} />
        </View>
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <ThemedText style={styles.privacyText}>
{`GİZLİLİK POLİTİKASI

Son güncelleme: Nisan 2026

İslam Rehberi AI uygulaması ("Uygulama") olarak kullanıcılarımızın gizliliğine büyük önem veriyoruz.

1. TOPLANAN VERİLER

Uygulamamız aşağıdaki verileri yalnızca cihazınızda (yerel olarak) saklar:
• Sohbet geçmişi
• Kullanıcı ayarları (ses, tema tercihleri)
• Öğrenme verileri (kullanıcının öğrettiği bilgiler)

Bu veriler hiçbir sunucuya gönderilmez ve cihazınızın dışına çıkmaz.

2. API KULLANIMI

Kullanıcının isteğe bağlı olarak girdiği API anahtarları:
• Gemini API anahtarı: Yalnızca Google'ın yapay zeka servisine soru göndermek için kullanılır
• Groq API anahtarı: Yalnızca Groq yapay zeka servisine soru göndermek için kullanılır

Bu anahtarlar yalnızca cihazınızda saklanır ve üçüncü taraflarla paylaşılmaz.

3. MİKROFON ERİŞİMİ

Uygulama, sesli sohbet özelliği için mikrofon erişimi ister. Bu erişim:
• Yalnızca kullanıcı sesli sohbet başlattığında aktif olur
• Ses kaydı kalıcı olarak saklanmaz
• Ses verileri hiçbir sunucuya gönderilmez

4. ÇOCUKLARIN GİZLİLİĞİ

Uygulamamız her yaş grubu için uygundur ve çocuklardan bilerek kişisel veri toplamaz.

5. VERİ GÜVENLİĞİ

Tüm veriler cihazınızda SQLite veritabanında şifreli olarak saklanır. Uygulama kaldırıldığında tüm veriler silinir.

6. DEĞİŞİKLİKLER

Bu gizlilik politikası güncellenebilir. Değişiklikler uygulama güncellemesiyle yayınlanır.

7. İLETİŞİM

Sorularınız için: islamrehberiai@gmail.com`}
          </ThemedText>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#0A7B4C" />
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle}>Hakkında</ThemedText>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* App Info */}
        <View style={styles.appInfoSection}>
          <LinearGradient
            colors={['#0A7B4C', '#10A85F']}
            style={styles.appIconContainer}
          >
            <Ionicons name="book" size={48} color="#fff" />
          </LinearGradient>
          <ThemedText style={styles.appName}>İslam Rehberi AI</ThemedText>
          <ThemedText style={styles.appVersion}>Sürüm {appVersion}</ThemedText>
          <ThemedText style={styles.appDesc}>
            Kuran, Hadis ve İslam fıkhı konularında yapay zeka destekli rehberiniz
          </ThemedText>
        </View>

        {/* Stats */}
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <ThemedText style={styles.statValue}>6236</ThemedText>
            <ThemedText style={styles.statLabel}>Ayet</ThemedText>
          </View>
          <View style={styles.statItem}>
            <ThemedText style={styles.statValue}>36K+</ThemedText>
            <ThemedText style={styles.statLabel}>Hadis</ThemedText>
          </View>
          <View style={styles.statItem}>
            <ThemedText style={styles.statValue}>100+</ThemedText>
            <ThemedText style={styles.statLabel}>Fıkıh Konusu</ThemedText>
          </View>
          <View style={styles.statItem}>
            <ThemedText style={styles.statValue}>120+</ThemedText>
            <ThemedText style={styles.statLabel}>Dua</ThemedText>
          </View>
        </View>

        {/* Features */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Özellikler</ThemedText>
          {[
            { icon: 'chatbubbles', text: 'Yapay Zeka Destekli Sohbet' },
            { icon: 'mic', text: 'Sesli İletişim' },
            { icon: 'book', text: 'Kuran-ı Kerim (Arapça + Meali)' },
            { icon: 'library', text: 'Kütüb-i Sitte Hadis Koleksiyonu' },
            { icon: 'school', text: 'İslam İlmihali ve Fıkıh' },
            { icon: 'heart', text: 'Dua ve Zikirler' },
            { icon: 'time', text: 'Namaz Vakitleri' },
            { icon: 'people', text: 'Sahabe Biyografileri' },
            { icon: 'globe', text: 'Siyer-i Nebi (İslam Tarihi)' },
          ].map((item, index) => (
            <View key={index} style={styles.featureRow}>
              <Ionicons name={item.icon as any} size={20} color="#0A7B4C" />
              <ThemedText style={styles.featureText}>{item.text}</ThemedText>
            </View>
          ))}
        </View>

        {/* Links */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Yasal</ThemedText>
          <TouchableOpacity style={styles.linkRow} onPress={() => setShowPrivacy(true)}>
            <Ionicons name="shield-checkmark" size={20} color="#0A7B4C" />
            <ThemedText style={styles.linkText}>Gizlilik Politikası</ThemedText>
            <Ionicons name="chevron-forward" size={16} color="#999" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.linkRow} onPress={() => Linking.openURL('mailto:islamrehberiai@gmail.com')}>
            <Ionicons name="mail" size={20} color="#0A7B4C" />
            <ThemedText style={styles.linkText}>İletişim</ThemedText>
            <Ionicons name="chevron-forward" size={16} color="#999" />
          </TouchableOpacity>
        </View>

        {/* Disclaimer */}
        <View style={styles.disclaimerSection}>
          <Ionicons name="information-circle" size={20} color="#888" />
          <ThemedText style={styles.disclaimerText}>
            Bu uygulama bilgi amaçlıdır ve fetva niteliği taşımaz. Dini konularda kesin hüküm için bir İslam alimine danışmanız tavsiye edilir.
          </ThemedText>
        </View>

        <ThemedText style={styles.copyright}>
          © 2026 İslam Rehberi AI. Tüm hakları saklıdır.
        </ThemedText>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backBtn: {
    padding: 8,
    borderRadius: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  appInfoSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  appIconContainer: {
    width: 88,
    height: 88,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#0A7B4C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  appName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  appVersion: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
  },
  appDesc: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
    paddingHorizontal: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 8,
  },
  statItem: {
    width: '47%',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0A7B4C',
  },
  statLabel: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 12,
  },
  featureText: {
    fontSize: 14,
    color: '#555',
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  linkText: {
    flex: 1,
    fontSize: 15,
    color: '#333',
  },
  disclaimerSection: {
    flexDirection: 'row',
    backgroundColor: '#FFF3CD',
    padding: 14,
    borderRadius: 10,
    gap: 10,
    marginBottom: 16,
    alignItems: 'flex-start',
  },
  disclaimerText: {
    flex: 1,
    fontSize: 12,
    color: '#856404',
    lineHeight: 18,
  },
  copyright: {
    textAlign: 'center',
    fontSize: 12,
    color: '#AAA',
    marginBottom: 32,
  },
  privacyText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#444',
  },
});
