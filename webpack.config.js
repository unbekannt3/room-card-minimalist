const path = require('path');
const { EsbuildPlugin } = require('esbuild-loader');

module.exports = (env, argv) => {
	const isProduction = argv.mode === 'production';

	return {
		entry: './src/index.ts',
		mode: argv.mode || 'development',
		output: {
			filename: 'room-card-minimalist.js',
			path: path.resolve(__dirname, 'dist'),
			clean: true,
		},
		resolve: {
			extensions: ['.ts', '.js', '.json'],
			alias: {
				'@': path.resolve(__dirname, 'src'),
				'@types': path.resolve(__dirname, 'src/types'),
				'@utils': path.resolve(__dirname, 'src/utils'),
				'@services': path.resolve(__dirname, 'src/services'),
				'@constants': path.resolve(__dirname, 'src/constants'),
				'@styles': path.resolve(__dirname, 'src/styles'),
			},
		},
		module: {
			rules: [
				{
					// esbuild reads experimentalDecorators/useDefineForClassFields from tsconfig.json
					test: /\.[jt]s$/,
					loader: 'esbuild-loader',
					options: {
						target: 'es2020',
					},
					exclude: /node_modules/,
				},
			],
		},
		optimization: {
			minimize: isProduction,
			splitChunks: false,
			minimizer: [
				new EsbuildPlugin({
					target: 'es2020',
					legalComments: 'none',
					drop: isProduction ? ['console', 'debugger'] : [],
				}),
			],
		},
		devServer: {
			static: path.join(__dirname, 'dist'),
			port: 8080,
			host: '0.0.0.0',
			headers: {
				'Access-Control-Allow-Origin': '*',
			},
			// Error overlays
			client: {
				overlay: false,
			},
		},
	};
};
