const path = require('path');

module.exports = [
  {
    mode: 'development',
    entry: './src/renderer/renderer.tsx',
    target: 'electron-renderer',
    module: {
      rules: [
        { test: /\.tsx?$/, use: 'ts-loader', exclude: /node_modules/ },
        { test: /\.css$/, use: ['style-loader', 'css-loader'] },
      ],
    },
    resolve: { extensions: ['.tsx', '.ts', '.js'] },
    output: { filename: 'renderer.js', path: path.resolve(__dirname, 'dist/renderer') },
  },
  {
    mode: 'development',
    entry: './src/preload.ts',
    target: 'electron-preload',
    module: { rules: [{ test: /\.ts$/, use: 'ts-loader', exclude: /node_modules/ }] },
    resolve: { extensions: ['.ts', '.js'] },
    output: { filename: 'preload.js', path: path.resolve(__dirname, 'dist') },
  },
];
