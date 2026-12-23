interface DrawerStack {
  drawers: HTMLElement[];
  hidden: HTMLElement[];
  overflow: string;
  priority: string;
}

const stacks = new WeakMap<Document, DrawerStack>();

function isolateTopDrawer(stack: DrawerStack) {
  for (const node of stack.hidden) node.inert = false;
  stack.hidden.length = 0;

  let current: HTMLElement | undefined = stack.drawers[stack.drawers.length - 1];
  while (current && current !== current.ownerDocument.body) {
    const parent: ParentNode | null = current.parentNode;
    if (!parent) break;

    for (const sibling of Array.from(parent.children)) {
      if (sibling === current || !(sibling instanceof HTMLElement) || sibling.inert) continue;
      if (sibling.matches('script, style, link, template')) continue;

      sibling.inert = true;
      stack.hidden.push(sibling);
    }
    current = parent instanceof ShadowRoot ? parent.host as HTMLElement : current.parentElement ?? undefined;
  }
}

export function activeDrawer(host: HTMLElement) {
  const drawers = stacks.get(host.ownerDocument)?.drawers;
  return drawers?.[drawers.length - 1] === host;
}

/** Only the outermost drawer owns the original scroll policy. */
export function lockDrawerBackground(host: HTMLElement): () => void {
  const doc = host.ownerDocument;
  const style = doc.documentElement.style;
  const stack: DrawerStack = stacks.get(doc) ?? {
    drawers: [],
    hidden: [],
    overflow: style.getPropertyValue('overflow'),
    priority: style.getPropertyPriority('overflow'),
  };

  if (!stack.drawers.length) style.setProperty('overflow', 'hidden');
  stack.drawers.push(host);
  stacks.set(doc, stack);
  isolateTopDrawer(stack);

  return () => {
    const index = stack.drawers.indexOf(host);
    if (index < 0) return;

    stack.drawers.splice(index, 1);
    isolateTopDrawer(stack);
    if (stack.drawers.length) return;

    if (style.getPropertyValue('overflow') === 'hidden') {
      style.setProperty('overflow', stack.overflow, stack.priority);
    }
    stacks.delete(doc);
  };
}
