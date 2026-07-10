module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'react-native-iconify/babel',
        {
          icons: [
            'mdi:home',
            'mdi:magnify',
            'mdi:cart',
            'mdi:star',
            'mdi:trash-can-outline',
            'mdi:check',
            'mdi:cart-plus',
            'mdi:close',
            'mdi:book-open-page-variant',
            'mdi:cart-outline',
            'mdi:book-search-outline',
            'mdi:book-remove-outline',
            'mdi:weather-sunny',
            'mdi:weather-night',
            'mdi:book-heart'
          ],
        },
      ],
      [
        'module-resolver',
        {
          alias: {
            'react-native-linear-gradient': './src/components/common/LinearGradientWrapper',
          },
        },
      ],
    ],
  };
};
