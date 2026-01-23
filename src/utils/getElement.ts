function getElement<T extends Element>(selector: string): T {
  const el = document.querySelector<T>(selector);
  if (!el) throw new Error(`Element not found: ${selector}`);
  return el;
}

function getElements<T extends Element>(selector: string): NodeListOf<T> {
  const els = document.querySelectorAll<T>(selector);
  if (!els) throw new Error(`Elements Not Found: ${selector}`)
  return els
}

export { getElement }
export { getElements }