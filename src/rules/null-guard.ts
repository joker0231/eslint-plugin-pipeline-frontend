/**
 * P1: 展示后端数据时必须有 null/undefined 防护
 * 
 * 检查目标：访问可能为 null/undefined 的对象属性时，
 *           必须使用可选链（?.）或提供默认值（?? / ||），防止运行时崩溃。
 */

import { Rule } from 'eslint';

const rule: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    docs: {
      description: '展示后端数据时必须有 null/undefined 防护，防止页面白屏',
      recommended: false,
    },
    messages: {
      missingNullGuard:
        '【null防护】属性访问 "{{expression}}" 缺少 null/undefined 防护。\n' +
        '为什么：后端返回的数据可能缺少某些字段（接口变更、异常数据），直接访问会抛出 TypeError 导致白屏。\n' +
        '怎么修：使用可选链（?.）访问嵌套属性，用空值合并（??）提供默认值。\n' +
        '示例：\n' +
        '  // ❌ 危险：user 或 address 可能是 undefined\n' +
        '  <span>{user.address.city}</span>\n' +
        '\n' +
        '  // ✅ 安全：可选链 + 默认值\n' +
        '  <span>{user?.address?.city ?? "未填写"}</span>\n' +
        '\n' +
        '  // ✅ 安全：提前判空\n' +
        '  {user?.address && <span>{user.address.city}</span>}',
    },
    schema: [],
  },
  create(_context) {
    // TODO: 实现 AST 检查逻辑
    // 思路：
    // 1. 找到 JSXExpressionContainer 中的 MemberExpression
    // 2. 检查访问链深度 >= 2（如 a.b.c）
    // 3. 检查是否使用了可选链（OptionalMemberExpression）
    // 4. 或是否在条件渲染上下文中（{obj && <span>{obj.prop}</span>}）
    // 5. 深层访问没有防护则报告 missingNullGuard
    //
    // 注意：这个规则误报率较高，需要结合类型信息。
    // 骨架阶段先标记，后续可接入 TypeScript parser 减少误报。
    return {};
  },
};

export default rule;
