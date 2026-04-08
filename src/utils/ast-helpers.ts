/**
 * AST 遍历辅助函数
 * 
 * 供各规则文件使用的通用 AST 工具方法。
 * 后续实现规则的 create 函数时，复用这些辅助来减少重复代码。
 */

import { Rule } from 'eslint';
import type { Node } from 'estree';

/**
 * 向上遍历 AST，查找满足条件的祖先节点
 */
export function findAncestor(
  node: Node & Rule.NodeParentExtension,
  predicate: (n: Node) => boolean
): (Node & Rule.NodeParentExtension) | null {
  let current: (Node & Rule.NodeParentExtension) | null = (node as any).parent ?? null;
  while (current) {
    if (predicate(current)) return current;
    current = (current as any).parent ?? null;
  }
  return null;
}

/**
 * 检查节点是否在 try-catch 的 try block 内
 */
export function isInsideTryCatch(node: Node & Rule.NodeParentExtension): boolean {
  return findAncestor(node, (n) => n.type === 'TryStatement') !== null;
}

/**
 * 检查节点是否在指定类型的函数调用回调内
 * 例：检查是否在 Modal.confirm 的 onOk 回调中
 */
export function isInsideCallbackOf(
  node: Node & Rule.NodeParentExtension,
  calleeNames: string[]
): boolean {
  return findAncestor(node, (n) => {
    if (n.type !== 'CallExpression') return false;
    const callee = n.callee;
    // 简单匹配：直接函数名
    if (callee.type === 'Identifier' && calleeNames.includes(callee.name)) return true;
    // 成员表达式：obj.method
    if (
      callee.type === 'MemberExpression' &&
      callee.object.type === 'Identifier' &&
      callee.property.type === 'Identifier'
    ) {
      const fullName = `${callee.object.name}.${callee.property.name}`;
      return calleeNames.includes(fullName);
    }
    return false;
  }) !== null;
}

/**
 * 获取 JSX 元素的名称（支持 Button / antd.Button / default export 等）
 */
export function getJSXElementName(node: Node): string | null {
  if ((node as any).type !== 'JSXOpeningElement') return null;
  const nameNode = (node as any).name;
  if (!nameNode) return null;
  if (nameNode.type === 'JSXIdentifier') return nameNode.name;
  if (nameNode.type === 'JSXMemberExpression') {
    const obj = nameNode.object?.name ?? '';
    const prop = nameNode.property?.name ?? '';
    return `${obj}.${prop}`;
  }
  return null;
}

/**
 * 检查函数体中是否包含指定的方法调用
 * 用于检查 "函数中是否调用了 message.success" 等
 */
export function functionBodyContainsCall(
  funcNode: Node,
  calleeNames: string[]
): boolean {
  // 简化实现：遍历函数体查找调用
  // 完整实现需要递归遍历 AST 子树
  // 骨架阶段提供接口定义，实际遍历逻辑后续补充
  void funcNode;
  void calleeNames;
  return false; // TODO: 实现递归遍历
}

/**
 * 从 MemberExpression 构建完整的属性访问路径
 * 例：user.address.city → ['user', 'address', 'city']
 */
export function getMemberExpressionChain(node: Node): string[] {
  if (node.type === 'Identifier') return [node.name];
  if (node.type === 'MemberExpression') {
    const objChain = getMemberExpressionChain(node.object as Node);
    if (node.property.type === 'Identifier') {
      objChain.push(node.property.name);
    }
    return objChain;
  }
  return [];
}

/**
 * 检查节点是否是异步函数（async 关键字）
 */
export function isAsyncFunction(node: Node): boolean {
  return (
    (node.type === 'FunctionDeclaration' ||
      node.type === 'FunctionExpression' ||
      node.type === 'ArrowFunctionExpression') &&
    (node as any).async === true
  );
}
