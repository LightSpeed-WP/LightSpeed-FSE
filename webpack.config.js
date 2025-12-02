const fs = require('fs');
const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const pkg = require('./package.json');

function getStyleHeader() {
    const theme = pkg.theme || {};

    const tags = Array.isArray(theme.tags) ? theme.tags.join(', ') : (theme.tags || '');

    return `/*
Theme Name: ${theme.name || ''}
Theme URI: ${theme.uri || ''}
Author: ${theme.author || ''}
Author URI: ${theme.authorUri || ''}
Description: ${theme.description || ''}
Version: ${pkg.version || ''}
Requires at least: ${theme.requiresAtLeast || ''}
Tested up to: ${theme.testedUpTo || ''}
Requires PHP: ${theme.requiresPhp || ''}
Text Domain: ${theme.textDomain || ''}
Tags: ${tags}
*/
`;
}

class StyleCssHeaderPlugin {
    apply(compiler) {
        const writeHeader = () => {
            const header = getStyleHeader();
            const filePath = path.resolve(__dirname, 'style.css');

            fs.writeFileSync(filePath, header);
        };

        compiler.hooks.beforeRun.tap('StyleCssHeaderPlugin', writeHeader);
        compiler.hooks.watchRun.tap('StyleCssHeaderPlugin', writeHeader);
    }
}

module.exports = {
    entry: {
        app: [
            './src/ts/app.ts',
            './src/scss/app.scss'
        ]
    },
    output: {
        path: path.resolve(__dirname, 'build'),
        filename: 'app.js'
    },
    module: {
        rules: [
            {
                test: /\.ts$/,
                use: 'ts-loader',
                exclude: /node_modules/
            },
            {
                test: /\.scss$/,
                use: [
                    MiniCssExtractPlugin.loader,
                    {
                        loader: 'css-loader',
                        options: {
                            url: false
                        }
                    },
                    {
                        loader: 'sass-loader',
                        options: {
                            implementation: require('sass')
                        }
                    }
                ]
            }
        ]
    },
    resolve: {
        extensions: [ '.ts', '.js' ]
    },
    plugins: [
        new MiniCssExtractPlugin(
            {
                filename: 'app.css'
            }
        ),
        new StyleCssHeaderPlugin()
    ]
};
