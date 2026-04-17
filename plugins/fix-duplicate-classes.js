/**
 * Expo Config Plugin — Android'de com.android.support (eski support library)
 * ile androidx (yeni) arasındaki duplicate class çakışmasını çözer.
 *
 * @react-native-voice/voice eski com.android.support bağımlılıkları taşıdığı
 * için tüm com.android.support grubunu exclude eder.
 */
const { withProjectBuildGradle } = require('@expo/config-plugins');

module.exports = function withFixDuplicateClasses(config) {
  return withProjectBuildGradle(config, (config) => {
    const { modResults } = config;

    if (modResults.contents.includes("exclude group: 'com.android.support'")) {
      return config;
    }

    modResults.contents = modResults.contents.replace(
      /allprojects\s*\{\s*\n(\s*)repositories\s*\{/,
      `allprojects {\n$1configurations.all {\n$1  exclude group: 'com.android.support'\n$1}\n$1repositories {`
    );

    return config;
  });
};
