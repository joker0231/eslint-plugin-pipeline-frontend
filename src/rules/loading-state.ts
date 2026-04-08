/**
 * P1: 异步数据依赖的页面必须有 loading 占位
 * 
 * 检查目标：使用 useEffect + fetch/axios 加载数据的组件，
 *           必须有对应的 loading 状态和加载占位 UI（Skeleton / Spin / Loading）。
 */

import { Rule } from 'eslint';

const rule: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    docs: {
      description: '异步加载数据时必须有 loading 占位状态，避免用户看到空白或闪烁',
      recommended: false,
    },
    messages: {
      missingLoadingState:
        '【加载状态】组件中有异步数据请求但未发现 loading 状态管理。\n' +
        '为什么：数据加载需要时间（几百毫秒到几秒），没有 loading 占位时用户会看到空白页面或内容闪烁。\n' +
        '怎么修：添加 loading 状态变量，请求期间展示骨架屏或加载指示器。\n' +
        '示例：\n' +
        '  const [loading, setLoading] = useState(true);\n' +
        '  const [data, setData] = useState([]);\n' +
        '  useEffect(() => {\n' +
        '    fetchData().then(setData).finally(() => setLoading(false));\n' +
        '  }, []);\n' +
        '  if (loading) return <Skeleton active />;\n' +
        '  return <DataTable data={data} />;',
    },
    schema: [],
  },
  create(_context) {
    // TODO: 实现 AST 检查逻辑
    // 思路：
    // 1. 找到组件函数中的 useEffect，其回调包含 fetch/axios 调用
    // 2. 检查同一组件中是否有 loading 相关的 useState：
    //    - useState(true) / useState(false) 且变量名含 loading/isLoading
    // 3. 检查 JSX 返回值中是否有基于 loading 的条件渲染：
    //    - if (loading) return <Skeleton/>
    //    - {loading ? <Spin/> : <Content/>}
    // 4. 没有 loading 状态管理则报告 missingLoadingState
    return {};
  },
};

export default rule;
