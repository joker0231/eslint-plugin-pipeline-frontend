/**
 * eslint-plugin-pipeline-frontend
 * 
 * 前端交互规范守卫 — 通过 AST 静态分析检查常见前端交互问题
 * 
 * P0（error）：不过就报错，阻断 CI
 * P1（warn）：强烈建议，不阻断但需关注
 */

import buttonLoading from './rules/button-loading';
import apiErrorHandling from './rules/api-error-handling';
import formValidation from './rules/form-validation';
import operationFeedback from './rules/operation-feedback';
import dangerConfirm from './rules/danger-confirm';
import listEmptyState from './rules/list-empty-state';
import loadingState from './rules/loading-state';
import nullGuard from './rules/null-guard';

export const rules = {
  // P0 — 必须，severity: error
  'button-loading': buttonLoading,
  'api-error-handling': apiErrorHandling,
  'form-validation': formValidation,
  'operation-feedback': operationFeedback,
  'danger-confirm': dangerConfirm,

  // P1 — 强烈建议，severity: warn
  'list-empty-state': listEmptyState,
  'loading-state': loadingState,
  'null-guard': nullGuard,
};

export const configs = {
  recommended: {
    plugins: ['pipeline-frontend'],
    rules: {
      // P0 — error
      'pipeline-frontend/button-loading': 'error',
      'pipeline-frontend/api-error-handling': 'error',
      'pipeline-frontend/form-validation': 'error',
      'pipeline-frontend/operation-feedback': 'error',
      'pipeline-frontend/danger-confirm': 'error',

      // P1 — warn
      'pipeline-frontend/list-empty-state': 'warn',
      'pipeline-frontend/loading-state': 'warn',
      'pipeline-frontend/null-guard': 'warn',
    },
  },
};
