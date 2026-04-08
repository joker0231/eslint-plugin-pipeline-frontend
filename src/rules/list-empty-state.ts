/**
 * P1: 列表组件必须处理空状态
 * 
 * 检查目标：渲染数组数据的组件（.map()）必须同时处理 length === 0 的情况，
 *           展示空状态占位（Empty / "暂无数据"），而不是留一片空白。
 */

import { Rule } from 'eslint';

const rule: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    docs: {
      description: '渲染列表数据时必须处理空状态，避免页面出现空白区域',
      recommended: false,
    },
    messages: {
      missingEmptyState:
        '【列表空状态】数组 "{{name}}" 使用 .map() 渲染但未处理空状态。\n' +
        '为什么：当数据为空时，用户看到一片空白会以为页面坏了，不知道是"没有数据"还是"加载失败"。\n' +
        '怎么修：在 .map() 之前加条件判断，length === 0 时展示空状态组件。\n' +
        '示例：\n' +
        '  {list.length === 0 ? (\n' +
        '    <Empty description="暂无数据" />\n' +
        '  ) : (\n' +
        '    list.map(item => <Card key={item.id} {...item} />)\n' +
        '  )}\n' +
        '或使用早返回模式：\n' +
        '  if (!list?.length) return <Empty description="暂无数据" />;\n' +
        '  return list.map(item => <Card key={item.id} {...item} />);',
    },
    schema: [],
  },
  create(_context) {
    // TODO: 实现 AST 检查逻辑
    // 思路：
    // 1. 找到 CallExpression，callee 为 MemberExpression（*.map）
    // 2. 且在 JSX 表达式上下文中（ReturnStatement 或 JSXExpressionContainer）
    // 3. 检查同作用域中是否有对同一数组的 .length 判断
    //    - ConditionalExpression: arr.length === 0 ? <Empty/> : arr.map(...)
    //    - IfStatement: if (!arr.length) return <Empty/>
    //    - LogicalExpression: arr.length > 0 && arr.map(...)
    // 4. 没有空状态处理则报告 missingEmptyState
    return {};
  },
};

export default rule;
