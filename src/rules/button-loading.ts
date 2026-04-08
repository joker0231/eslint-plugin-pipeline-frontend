/**
 * P0: 异步按钮必须有 loading 状态
 * 
 * 检查目标：onClick 中包含异步操作（async/await、fetch、axios）的按钮，
 *           必须有对应的 loading/disabled 状态控制，防止用户重复点击。
 */

import { Rule } from 'eslint';

const rule: Rule.RuleModule = {
  meta: {
    type: 'problem',
    docs: {
      description: '异步按钮必须有 loading 状态控制，防止重复提交',

      recommended: true,
    },
    messages: {
      missingLoading:
        '【按钮loading】异步按钮 "{{name}}" 缺少 loading 状态控制。\n' +
        '为什么：用户重复点击会导致重复请求，造成数据异常（重复下单、重复提交等）。\n' +
        '怎么修：在 onClick 中设置 loading=true，请求完成后（包括失败）设置 loading=false。\n' +
        '示例：\n' +
        '  const [submitting, setSubmitting] = useState(false);\n' +
        '  const handleClick = async () => {\n' +
        '    setSubmitting(true);\n' +
        '    try { await api.submit(data); } finally { setSubmitting(false); }\n' +
        '  };\n' +
        '  <Button loading={submitting} onClick={handleClick}>提交</Button>',
    },
    schema: [],
  },
  create(_context) {
    // TODO: 实现 AST 检查逻辑
    // 思路：
    // 1. 找到 JSXElement 中 name 为 Button/button 的节点
    // 2. 检查 onClick 属性值是否包含 async/await 或 fetch/axios 调用
    // 3. 如果是异步 onClick，检查同级属性中是否有 loading/disabled 绑定
    // 4. 没有则报告 missingLoading
    return {};
  },
};

export default rule;
