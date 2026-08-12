'use client';

import { useEffect, useRef, useState } from 'react';
import { DEFAULT_EMOJI, EmojiEntry, findEmojiForItemName } from '../../lib/emojiData';
import EmojiPicker from './EmojiPicker';
import ItemNameInput from './ItemNameInput';

interface AddItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (name: string, emoji: string) => void;
}

/**
 * Add Item modal with iOS-sheet style on mobile (bottom-anchored) and
 * centred card on desktop.
 *
 * Focus trap cycles Tab/Shift+Tab within the modal while open.
 * Escape key and backdrop click both close the modal.
 */
export default function AddItemModal({ isOpen, onClose, onAdd }: AddItemModalProps) {
  const [inputValue, setInputValue] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState(DEFAULT_EMOJI);
  const [hasManualEmojiSelection, setHasManualEmojiSelection] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  // Holds the element that had focus before the modal opened so we can restore it on close.
  const returnFocusRef = useRef<Element | null>(null);

  // Capture the currently focused element when the modal opens; restore it on close.
  useEffect(() => {
    if (isOpen) {
      returnFocusRef.current = document.activeElement;
    } else {
      setInputValue('');
      setSelectedEmoji(DEFAULT_EMOJI);
      setHasManualEmojiSelection(false);
      // Return focus to the triggering element if it is focusable.
      if (returnFocusRef.current instanceof HTMLElement) {
        returnFocusRef.current.focus();
      }
      returnFocusRef.current = null;
    }
  }, [isOpen]);

  // Escape key listener
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Focus trap: intercept Tab/Shift+Tab at the dialog level
  function handleDialogKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key !== 'Tab') return;

    const dialog = dialogRef.current;
    if (!dialog) return;

    const focusableSelectors =
      'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusable = Array.from(
      dialog.querySelectorAll<HTMLElement>(focusableSelectors)
    ).filter((el) => el.offsetParent !== null); // visible only

    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  function handleAdd() {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    onAdd(trimmed, selectedEmoji);
    onClose();
  }

  function handleNameChange(value: string) {
    setInputValue(value);
    if (!hasManualEmojiSelection) {
      setSelectedEmoji(findEmojiForItemName(value) ?? DEFAULT_EMOJI);
    }
  }

  function handleEmojiSelect({ emoji, label }: EmojiEntry) {
    setHasManualEmojiSelection(true);
    setSelectedEmoji(emoji);
    setInputValue(label);
  }

  function handleBackdropClick(e: React.MouseEvent<HTMLDivElement>) {
    // Only close if the click was directly on the backdrop, not on the card.
    if (e.target === e.currentTarget) {
      onClose();
    }
  }

  if (!isOpen) return null;

  const canAdd = inputValue.trim().length > 0;

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 flex items-end justify-center md:items-center"
      style={{ background: 'rgba(0,0,0,0.4)', zIndex: 50 }}
      onClick={handleBackdropClick}
      aria-hidden="false"
    >
      {/* Modal card */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onKeyDown={handleDialogKeyDown}
        className={[
          'w-full bg-[var(--color-surface)] p-6',
          // Mobile: bottom sheet with rounded top corners
          'rounded-t-[var(--radius-modal)]',
          // Desktop: centred card with all corners rounded, max width
          'md:rounded-[var(--radius-modal)] md:max-w-[420px] md:w-full',
        ].join(' ')}
      >
        {/* Header row */}
        <div className="flex items-center justify-between mb-5">
          <button
            type="button"
            onClick={onClose}
            className="text-[var(--color-primary)] text-base font-medium px-1"
          >
            Cancel
          </button>
          <h2
            id="modal-title"
            className="text-base font-semibold text-[var(--color-text-primary)]"
          >
            New Item
          </h2>
          <button
            type="button"
            onClick={handleAdd}
            disabled={!canAdd}
            className={[
              'text-base font-semibold px-1 transition-opacity',
              canAdd
                ? 'text-[var(--color-primary)]'
                : 'text-[var(--color-primary)] opacity-30',
            ].join(' ')}
          >
            Add
          </button>
        </div>

        {/* Name input */}
        <div className="mb-4">
          <ItemNameInput
            value={inputValue}
            onChange={handleNameChange}
            onClear={() => handleNameChange('')}
          />
        </div>

        {/* Emoji picker */}
        <EmojiPicker selectedEmoji={selectedEmoji} onSelect={handleEmojiSelect} />
      </div>
    </div>
  );
}
