// #region Imports

import type { DefaultTreeAdapterTypes } from 'parse5';

// #endregion

/** Lists every node below a parent in the order of the document. It keeps its own stack, so deeply nested markup cannot exhaust the call stack. */
export function* nodesBelow(parent: DefaultTreeAdapterTypes.ParentNode): Generator<DefaultTreeAdapterTypes.ChildNode> {
    const open = [parent.childNodes.values()];
    for (let nodes = open.at(-1); nodes !== undefined; nodes = open.at(-1)) {
        const { done, value: node } = nodes.next();
        if (done === true) {
            open.pop();
            continue;
        }
        yield node;
        if ('childNodes' in node) open.push(node.childNodes.values());
    }
}
