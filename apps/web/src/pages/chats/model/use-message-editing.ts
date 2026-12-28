import { useState } from 'react';

export const useMessageEditing = () => {
  const [editingIds, setEditingIds] = useState<string[]>([]);

  const startEditing = (id: string) =>
    setEditingIds((current) =>
      current.includes(id) ? current : [...current, id],
    );

  const stopEditing = (id: string) =>
    setEditingIds((current) => current.filter((value) => value !== id));

  return { editingIds, startEditing, stopEditing };
};
