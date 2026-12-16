'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { EllipsisVertical } from 'lucide-react';

import PressableBtn from '@/components/buttons/PressableBtn';

const MENU_WIDTH = 168;

export type DocumentMenuAction = {
  label: string;
  icon: ReactNode;
  onClick: () => void;
  tone?: 'default' | 'success' | 'danger';
};

type DocumentActionsMenuProps = {
  actions: DocumentMenuAction[];
};

const toneClassNames: Record<
  NonNullable<DocumentMenuAction['tone']>,
  string
> = {
  default: 'text-text hover:bg-[#1A7A6E]/10',
  success: 'text-text hover:bg-[#1A7A6E]/10',
  danger: 'text-[#E74C3C] hover:bg-[#E74C3C]/10',
};

function DocumentActionsMenu({ actions }: DocumentActionsMenuProps) {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const toggleMenu = () => {
    if (!open && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setPosition({
        top: rect.bottom + 6,
        left: Math.max(
          8,
          Math.min(rect.right - MENU_WIDTH, window.innerWidth - MENU_WIDTH - 8),
        ),
      });
    }
    setOpen((prev) => !prev);
  };

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        containerRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const closeMenu = () => setOpen(false);

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', closeMenu, true);
    window.addEventListener('resize', closeMenu);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', closeMenu, true);
      window.removeEventListener('resize', closeMenu);
    };
  }, [open]);

  const selectAction = (action: () => void) => {
    setOpen(false);
    action();
  };

  return (
    <div ref={containerRef} className="inline-flex justify-center">
      <PressableBtn
        handleClick={toggleMenu}
        ariaLabel="Document actions"
        leftComponent={<EllipsisVertical size={16} className="text-muted" />}
        className="rounded p-1.5 hover:bg-[#1A7A6E]/10 cursor-pointer"
      />

      {open && (
        <div
          ref={menuRef}
          role="menu"
          style={{ top: position.top, left: position.left }}
          className="fixed z-50 w-42 rounded border border-border bg-bg p-1 shadow-lg"
        >
          {actions.map((action) => (
            <PressableBtn
              key={action.label}
              handleClick={() => selectAction(action.onClick)}
              title={action.label}
              leftComponent={action.icon}
              className={`w-full justify-start rounded px-2.5 py-2 text-xs cursor-pointer ${
                toneClassNames[action.tone ?? 'default']
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default DocumentActionsMenu;
