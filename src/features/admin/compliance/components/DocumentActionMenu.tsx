'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, EllipsisVertical, Eye, XCircle } from 'lucide-react';

import PressableBtn from '@/components/buttons/PressableBtn';

const MENU_WIDTH = 168;

type DocumentActionsMenuProps = {
  onView: () => void;
  onApprove: () => void;
  onReject: () => void;
};

function DocumentActionsMenu({
  onView,
  onApprove,
  onReject,
}: DocumentActionsMenuProps) {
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
          <PressableBtn
            handleClick={() => selectAction(onView)}
            title="View"
            leftComponent={<Eye size={15} />}
            className="w-full justify-start rounded px-2.5 py-2 text-xs text-text hover:bg-[#1A7A6E]/10 cursor-pointer"
          />
          <PressableBtn
            handleClick={() => selectAction(onApprove)}
            title="Approve"
            leftComponent={
              <CheckCircle2 size={15} className="text-[#1A7A6E]" />
            }
            className="w-full justify-start rounded px-2.5 py-2 text-xs text-text hover:bg-[#1A7A6E]/10 cursor-pointer"
          />
          <PressableBtn
            handleClick={() => selectAction(onReject)}
            title="Reject"
            leftComponent={<XCircle size={15} className="text-[#E74C3C]" />}
            className="w-full justify-start rounded px-2.5 py-2 text-xs text-[#E74C3C] hover:bg-[#E74C3C]/10 cursor-pointer"
          />
        </div>
      )}
    </div>
  );
}
export default DocumentActionsMenu;
