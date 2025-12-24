module.exports = {
    // 根目录标识（Monorepo 必加，避免 ESLint 向上查找配置）
    root: true,

    // 运行环境（根据项目调整，如仅 Node 项目则删去 browser）
    env: {
        browser: true,
        es2022: true,
        node: true,
    },

    // 解析器配置（核心：解析 TS 代码）
    parser: '@typescript-eslint/parser',
    parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        // 关联 TS 配置，实现类型感知的规则校验（Monorepo 根配置）
        project: ['./tsconfig.base.json'],
        tsconfigRootDir: __dirname,
    },

    // 插件集
    plugins: [
        '@typescript-eslint',
        'prettier', // 集成 Prettier
    ],

    // 继承的规则集（顺序：从通用到特殊，最后是 Prettier 兼容）
    extends: [
        'eslint:recommended', // Eslint 官方推荐规则
        'plugin:@typescript-eslint/recommended', // TS 基础推荐规则
        'plugin:@typescript-eslint/recommended-requiring-type-checking', // TS 类型感知规则
        'plugin:prettier/recommended', // 关键：Prettier 兼容（必须放最后）
    ],

    // 自定义规则（覆盖继承的规则）
    rules: {
        // ========== 基础 ESLint 规则 ==========
        'no-console': ['warn', { allow: ['warn', 'error'] }], // 禁止 console.log，允许 warn/error
        'no-debugger': 'error', // 禁止 debugger
        'no-undef': 'off', // 交给 TS 校验未定义变量
        'no-empty': ['error', { allowEmptyCatch: true }], // 禁止空代码块（允许空 catch）

        // ========== TS 专属规则 ==========
        '@typescript-eslint/no-explicit-any': 'error', // 禁止显式 any（核心！）
        '@typescript-eslint/no-unused-vars': [
            'error',
            {
                argsIgnorePattern: '^_', // 允许下划线开头的未使用参数（如 _ctx）
                varsIgnorePattern: '^_',
            },
        ],
        '@typescript-eslint/prefer-const': 'error', // 强制用 const 声明不变变量
        '@typescript-eslint/no-non-null-assertion': 'error', // 禁止非空断言（!）
        '@typescript-eslint/consistent-type-definitions': ['error', 'interface'], // 统一用 interface 定义对象类型
        '@typescript-eslint/explicit-function-return-type': [
            'error',
            {
                allowExpressions: true, // 允许表达式式函数省略返回值
            },
        ],

        // ========== 导入规范 ==========
        'unused-imports/no-unused-imports': 'error', // 清理未使用的导入
        'import/order': 'off', // 关闭 ESLint 的 import 排序（交给 Prettier 插件）

        // ========== Prettier 集成 ==========
        'prettier/prettier': 'error', // 将 Prettier 格式问题标记为 ESLint 错误
    },

    // ========== Monorepo 适配（关键） ==========
    overrides: [
        {
            // 匹配所有子项目的 TS/TSX 文件
            files: ['packages/**/*.ts', 'packages/**/*.tsx'],
            parserOptions: {
                // 关联每个子项目的 tsconfig.json
                project: ['./packages/*/tsconfig.json'],
            },
        },
    ],

    // 忽略无需校验的文件
    ignorePatterns: [
        'node_modules/',
        'dist/',
        'build/',
        'coverage/',
        '*.config.js', // 忽略配置文件（如 vite.config.js）
    ],
};
