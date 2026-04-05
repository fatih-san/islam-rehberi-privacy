// Metro yapılandırması — .hdata dosyalarını asset olarak paketler (JS bundle'a inline ETMEZ)
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// .hdata uzantısını asset extensions'a ekle
config.resolver.assetExts.push('hdata');

module.exports = config;
