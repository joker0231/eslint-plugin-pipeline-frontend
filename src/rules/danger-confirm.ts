/**
 * P0: 危险操作（DELETE）必须有二次确认
 * 
 * 检查目标：DELETE 类请求之前必须有确认弹窗（Modal.confirm / confirm() / Popconfirm），
 *           防止用户误操作导致不可逆的数据丢失。
 */

import { Rule } from 'eslint';

const rule: Rule.RuleModule = {
  meta: {
    type: 'problem',
    docs: {
      description: 'DELETE 类危险操作必须有二次确认弹窗，防止误操作',
      recommended: true,
    },
    messages: {
      missingConfirm:
        '【危险操作确认】DELETE 操作 "{{operation}}" 缺少二次确认。\n' +
        '为什么：删除是不可逆操作，用户可能误点。没有确认弹窗会导致数据丢失且无法恢复。\n' +
        '怎么修：在执行删除前弹出确认框，用户确认后再发请求。\n' +
        '示例（Ant Design Modal.confirm）：\n' +
        '  const handleDelete = (id: string) => {\n' +
        '    Modal.confirm({\n' +
        '      title: "确认删除？",\n' +
        '      content: "删除后无法恢复，请确认。",\n' +
        '      okText: "确认删除",\n' +
        '      okType: "danger",\n' +
        '      onOk: () => api.delete(`/items/${id}`),\n' +
        '    });\n' +
        '  };\n' +
        '示例（Popconfirm 组件）：\n' +
        '  <Popconfirm title="确认删除？" onConfirm={() => handleDelete(id)}>\n' +
        '    <Button danger>删除</Button>\n' +
        '  </Popconfirm>',
    },
    schema: [],
  },
  create(_context) {
    // TODO: 实现 AST 检查逻辑
    // 思路：
    // 1. 找到 DELETE 操作调用：
    //    - fetch(url, { method: 'DELETE' })
    //    - axios.delete(url)
    // 2. 向上遍历，检查是否在以下确认上下文中：
    //    - Modal.confirm 的 onOk 回调内
    //    - Popconfirm 的 onConfirm 回调内
    //    - window.confirm() 条件判断内
    // 3. 不在确认上下文中则报告 missingConfirm
    return {};
  },
};

export default rule;
