'use client';

import { useState } from 'react';
import { useShoppingList } from '../../hooks/useShoppingList';
import AddItemModal from '../modal/AddItemModal';
import NavBarDesktop from '../layout/NavBarDesktop';
import NavBarMobile from '../layout/NavBarMobile';
import ItemGrid from './ItemGrid';
import FilterBanner from './FilterBanner';
import DeleteBanner from './DeleteBanner';
import MobileListHeader from './MobileListHeader';

export default function ShoppingListApp() {
  const { items, addItem, toggleItem, deleteItem } = useShoppingList();

  const [filterActive, setFilterActive] = useState(false);
  const [deleteMode, setDeleteMode] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const activeItems = items.filter((item) => item.active);
  const inactiveItems = items.filter((item) => !item.active);
  const activeCount = activeItems.length;
  const totalCount = items.length;

  const handleAddItem = () => setModalOpen(true);
  const handleFilterToggle = () => setFilterActive((prev) => !prev);
  const handleDeleteToggle = () => setDeleteMode((prev) => !prev);

  return (
    <>
      <NavBarDesktop
        activeCount={activeCount}
        totalCount={totalCount}
        filterActive={filterActive}
        deleteMode={deleteMode}
        onFilterToggle={handleFilterToggle}
        onDeleteToggle={handleDeleteToggle}
        onAddItem={handleAddItem}
      />

      <NavBarMobile
        filterActive={filterActive}
        deleteMode={deleteMode}
        onFilterToggle={handleFilterToggle}
        onDeleteToggle={handleDeleteToggle}
        onAddItem={handleAddItem}
      />

      <main className="min-h-screen bg-[var(--color-background)] pt-4 pb-24 px-4 md:pt-20 md:pb-8 md:px-4">
        <MobileListHeader />

        {filterActive && <FilterBanner />}
        {deleteMode && <DeleteBanner />}

        {totalCount === 0 && (
          <p className="mt-8 text-center text-[var(--color-text-secondary)]">
            Your list is empty — tap + to add your first item.
          </p>
        )}

        {filterActive && activeItems.length === 0 && totalCount > 0 && (
          <p className="mt-8 text-center text-[var(--color-text-secondary)]">
            All items are inactive right now.
          </p>
        )}

        <ItemGrid
          sectionLabel="To get"
          badgeColour="blue"
          items={activeItems}
          deleteMode={deleteMode}
          onTileToggle={toggleItem}
          onTileDelete={deleteItem}
        />

        {!filterActive && (
          <ItemGrid
            sectionLabel="Inactive — tap to reactivate"
            badgeColour="amber"
            items={inactiveItems}
            deleteMode={deleteMode}
            onTileToggle={toggleItem}
            onTileDelete={deleteItem}
          />
        )}
      </main>

      <AddItemModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={(name, emoji) => {
          addItem(name, emoji);
          setModalOpen(false);
        }}
      />
    </>
  );
}
