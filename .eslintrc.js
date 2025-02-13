module.exports = {
  extends: [require.resolve('@umijs/lint/dist/config/eslint')],
  globals: {
    page: true,
    REACT_APP_ENV: true,
  },
  rules: {
    'no-unused-vars': 'off',  // 关闭检查
    "@typescript-eslint/no-unused-vars": "warn"
  },
};
