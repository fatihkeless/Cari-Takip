const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

const defaultConfig = getDefaultConfig(__dirname);

const config = {
  transformer: {
    // Hermes için gerekli ayar
    minifierPath: 'metro-minify-terser',
    // Hermes aktif olduğunda bu ayarı kullanın
    unstable_allowRequireContext: true,
  },
  resolver: {
    assetExts: ['bin', 'txt', 'jpg', 'png', 'json', 'ttf'],
    sourceExts: ['js', 'jsx', 'ts', 'tsx', 'json'],
  },
};

module.exports = mergeConfig(defaultConfig, config);