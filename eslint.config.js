import js from '@eslint/js'
import prettier from 'eslint-config-prettier'


export default [
    js.configs.recommended,
    prettier,
    {
        files: ["**/*.js"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: {
                localStorage: "readonly",
                window: "readonly",
                document: "readonly"
            }
        },
        rules: {
            "no-unused-vars": "error",      // detecta variables declaradas sin usar
            "no-undef": "error",            // detecta variables usadas sin declarar
            "no-const-assign": "error",     // detecta reasignación de const

            // Buenas prácticas generales
            "eqeqeq": ["error", "always", { "null": "ignore" }],
            "no-console": "warn",           // avisa cuando dejas console.log olvidados
        }
    }
]