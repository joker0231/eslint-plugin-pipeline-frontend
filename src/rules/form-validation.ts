/**
 * P0: 表单提交前必须有字段校验
 * 
 * 检查目标：form 的 onSubmit/onFinish 处理函数中，必须在发请求前
 *           调用校验方法（form.validateFields / validate / schema.parse 等）。
 */

import { Rule } from 'eslint';

const rule: Rule.RuleModule = {
  meta: {
    type: 'problem',
    docs: {
      description: '表单提交前必须进行字段校验，防止无效数据提交到后端',
      recommended: true,
    },
    messages: {
      missingValidation:
        '【表单校验】表单提交处理函数 "{{handler}}" 中未发现字段校验逻辑。\n' +
        '为什么：用户可能输入非法数据（空字段、格式错误、超长文本），不校验会导致后端报错或数据污染。\n' +
        '怎么修：在提交请求前调用校验方法，校验通过后再发请求。\n' +
        '示例（Ant Design Form）：\n' +
        '  const handleSubmit = async () => {\n' +
        '    const values = await form.validateFields();  // ← 先校验\n' +
        '    await api.submit(values);                     // ← 再提交\n' +
        '  };\n' +
        '示例（手动校验）：\n' +
        '  if (!name.trim()) { message.error("姓名不能为空"); return; }\n' +
        '  if (!email.includes("@")) { message.error("邮箱格式错误"); return; }\n' +
        '  await api.submit({ name, email });',
    },
    schema: [],
  },
  create(_context) {
    // TODO: 实现 AST 检查逻辑
    // 思路：
    // 1. 找到 JSXElement name 为 Form/form 的节点
    // 2. 获取 onSubmit/onFinish 属性的处理函数
    // 3. 在函数体中搜索校验相关调用：
    //    - form.validateFields / form.validate / validateForm
    //    - schema.parse / schema.safeParse（zod）
    //    - 条件判断 + return（手动校验模式）
    // 4. 没找到则报告 missingValidation
    return {};
  },
};

export default rule;
