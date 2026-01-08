const path = require('path');

module.exports = {
    mode: 'none', // "production" | "development" | "none"
    target: 'node', // vscode extensions run in a Node.js-context 
    entry: {
        extension: './src/extension.ts' // the entry point of this extension, ⚠️ rename this to your entry point
    },
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: '[name].js',
        libraryTarget: 'commonjs',
    },
    externals: {
        vscode: 'commonjs vscode', // the vscode-module is created on-the-fly and must be excluded.
    },
    resolve: {
        // support ts-files and js-files
        extensions: ['.ts', '.js'],
    },
    module: {
        rules: [
            {
                test: /\.ts$/,
                exclude: /node_modules/,
                use: [
                    {
                        loader: 'ts-loader',
                    },
                ],
            },
        ],
    },
    devtool: 'nosources-source-map',
};
