'use client';

import { useId, useState } from 'react';

/**
 * Shows the first `visible` items and reveals the rest behind a button.
 * Hidden items stay in the HTML so search engines and screen readers can find them.
 */
export function ExpandableList({
  items,
  visible,
  label = 'View all',
  collapseLabel = 'Show fewer',
}: {
  items: string[];
  visible: number;
  label?: string;
  collapseLabel?: string;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const hasMore = items.length > visible;

  return (
    <div>
      <ul id={id} className="list-disc space-y-2 pl-5 marker:text-muted">
        {items.map((item, i) => (
          <li key={item} hidden={!open && i >= visible}>
            {item}
          </li>
        ))}
      </ul>
      {hasMore && (
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={id}
          className="link mt-6"
        >
          {open ? collapseLabel : label}
        </button>
      )}
    </div>
  );
}
