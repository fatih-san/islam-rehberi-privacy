/**
 * Expo Config Plugin — Android APK'da .hdata dosyalarını sıkıştırmasını engeller.
 *
 * Sorun: Android, tanınmayan uzantılı dosyaları APK içinde sıkıştırır.
 * 1MB+ sıkıştırılmış asset'ler FileDescriptor ile açılamaz (Android kısıtlaması).
 * Bu yüzden expo-asset'in downloadAsync() başarısız olur ve hadis verileri yüklenemez.
 *
 * Çözüm: aaptOptions { noCompress '.hdata' } → dosyalar APK'ya sıkıştırılmadan eklenir.
 */
const { withAppBuildGradle } = require('@expo/config-plugins');

module.exports = function withHdataNoCompress(config) {
  return withAppBuildGradle(config, (config) => {
    const { modResults } = config;

    // Zaten eklenmiş mi kontrol et
    if (modResults.contents.includes("noCompress '.hdata'")) {
      return config;
    }

    // androidResources bloğundan sonra aaptOptions ekle
    modResults.contents = modResults.contents.replace(
      /(\s*androidResources\s*\{[^}]*\})/,
      "$1\n    aaptOptions {\n        noCompress '.hdata'\n    }"
    );

    return config;
  });
};
