// SPDX-FileCopyrightText: 2026 Azhar Momin
// SPDX-License-Identifier: MIT

import { visit } from 'unist-util-visit';

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export default function remarkMermaid() {
  return (tree) => {
    visit(tree, 'code', (node, index, parent) => {
      if (node.lang !== 'mermaid' || !parent || typeof index !== 'number') {
        return;
      }

      const escaped = escapeHtml(node.value);
      parent.children[index] = {
        type: 'html',
        value: `<div class="mermaid-block" data-mermaid-block><pre class="mermaid-source-raw" hidden>${escaped}</pre></div>`,
      };
    });
  };
}
