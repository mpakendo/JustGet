import { ShoppingItem } from '../../lib/types';
import ItemTile from './ItemTile';
import SectionHeader from './SectionHeader';

interface ItemGridProps {
  sectionLabel: string;
  badgeColour: 'blue' | 'amber';
  items: ShoppingItem[];
  deleteMode: boolean;
  onTileToggle: (id: string) => void;
  onTileDelete: (id: string) => void;
}

export default function ItemGrid({
  sectionLabel,
  badgeColour,
  items,
  deleteMode,
  onTileToggle,
  onTileDelete,
}: ItemGridProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="mb-6">
      {/* Outer 8-column grid on desktop — columns 1 and 8 are empty padding */}
      <div className="md:grid md:grid-cols-8">
        <div className="md:col-start-2 md:col-span-6">
          <SectionHeader label={sectionLabel} count={items.length} badgeColour={badgeColour} />
          <div className="grid grid-cols-3 gap-3 md:grid-cols-6 md:gap-2">
            {items.map((item) => (
              <ItemTile
                key={item.id}
                item={item}
                deleteMode={deleteMode}
                onToggle={() => onTileToggle(item.id)}
                onDelete={() => onTileDelete(item.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
