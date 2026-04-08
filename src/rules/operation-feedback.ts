/**
 * P0: 写操作完成后必须有用户反馈
 * 
 * 检查目标：POST/PUT/PATCH/DELETE 请求完成后，必须有用户可感知的反馈
 *          （message.success/notification/toast/alert 等），不能静默完成。
 */

import { Rule } from 'eslint';

const rule: Rule.RuleModule = {
  meta: {
    type: 'problem',
    docs: {
      description: '写操作（POST/PUT/DELETE）完成后必须有用户可感知的反馈',
      recommended: true,
    },
    messages: {
      missingFeedback:
        '【操作反馈】写操作 "{{operation}}" 完成后缺少用户反馈。\n' +
        '为什么：用户点了按钮但没有任何反馈，会以为操作没生效，导致重复操作或困惑。\n' +
        '怎么修：在请求成功后调用 message.success / notification.success / toast 等反馈方法。\n' +
        '示例：\n' +
        '  const handleDelete = async (id: string) => {\n' +
        '    await api.delete(`/items/${id}`);\n' +
        '    message.success("删除成功");           // ← 成功反馈\n' +
        '    refreshList();                          // ← 刷新列表\n' +
        '  };\n' +
        '注意：失败反馈通常在 catch 中处理（见 api-error-handling 规则），这里关注成功路径。',
    },
    schema: [],
  },
  create(_context) {
    // TODO: 实现 AST 检查逻辑
    // 思路：
    // 1. 找到写操作调用：
    //    - fetch(url, { method: 'POST'|'PUT'|'PATCH'|'DELETE' })
    //    - axios.post / axios.put / axios.patch / axios.delete
    // 2. 在同一函数作用域中，检查调用之后是否有反馈方法：
    //    - message.success / message.info
    //    - notification.success / notification.open
    //    - toast / Toast.show
    //    - alert
    // 3. 没找到则报告 missingFeedback
    return {};
  },
};

export default rule;
