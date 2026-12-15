import { useEffect } from 'react';

const DEVTOOLS_SHIFT_KEYS = new Set(['i', 'j', 'c']);

function isInspectShortcut(event) {
  const key = (event.key || '').toLowerCase();

  if (key === 'f12') {
    return true;
  }

  const hasPrimaryModifier = event.ctrlKey || event.metaKey;
  if (!hasPrimaryModifier) {
    return false;
  }

  // Block Ctrl+U / Cmd+U (view source)
  if (key === 'u' && !event.shiftKey && !event.altKey) {
    return true;
  }

  // Block Ctrl+Shift+{I,J,C} on Windows/Linux and Cmd+Opt+{I,J,C} on macOS
  if (DEVTOOLS_SHIFT_KEYS.has(key) && (event.shiftKey || event.altKey)) {
    return true;
  }

  return false;
}

/**
 * Suppresses the right-click context menu and standard DevTools keyboard
 * shortcuts on the page while leaving normal clicks and copy actions intact.
 */
export function useDisableInspect() {
  useEffect(() => {
    const handleContextMenu = (event) => {
      event.preventDefault();
    };

    const handleKeyDown = (event) => {
      if (isInspectShortcut(event)) {
        event.preventDefault();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);
}
