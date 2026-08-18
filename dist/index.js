/**
 * Stamp — community plugin for Dripnex.
 * Inserts the local date or an ISO timestamp at the cursor.
 *
 * Must be CommonJS. The desktop loads it with new Function('module', 'exports', code).
 */

function pad(n) {
  return String(n).padStart(2, '0');
}

function localDate(now) {
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function localDateTime(now) {
  return `${localDate(now)} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

function insert(context, text) {
  if (!context.editor || typeof context.editor.insertAtCursor !== 'function') {
    return false;
  }
  context.editor.insertAtCursor(text);
  return true;
}

module.exports = {
  id: 'stamp',
  name: 'Stamp',
  version: '0.1.0',
  description: 'Insert the current date or timestamp at the cursor.',

  activate(context) {
    const removeDate = context.menu.add({
      label: 'Insert Date',
      accelerator: 'Mod+Shift+T',
      click: () => insert(context, localDate(new Date())),
    });

    const removeStamp = context.menu.add({
      label: 'Insert Timestamp',
      click: () => insert(context, localDateTime(new Date())),
    });

    const removeIso = context.menu.add({
      label: 'Insert ISO Timestamp',
      click: () => insert(context, new Date().toISOString()),
    });

    return {
      dispose() {
        removeDate();
        removeStamp();
        removeIso();
      },
    };
  },
};
