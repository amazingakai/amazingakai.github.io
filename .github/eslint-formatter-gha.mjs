// SPDX-FileCopyrightText: 2026 Azhar Momin
// SPDX-License-Identifier: MIT

import path from 'node:path';

export default function format(results) {
  const cwd = process.cwd();
  const lines = [];

  for (const result of results) {
    const file = path.relative(cwd, result.filePath).replaceAll('\\', '/');
    for (const msg of result.messages) {
      const level = msg.severity === 2 ? 'error' : 'warning';
      const line = msg.line ?? 1;
      const col = msg.column ?? 1;
      const title = msg.ruleId ? `,title=${msg.ruleId}` : '';
      lines.push(
        `::${level} file=${file},line=${line},col=${col}${title}::${msg.message}`
      );
    }
  }

  return lines.join('\n');
}
