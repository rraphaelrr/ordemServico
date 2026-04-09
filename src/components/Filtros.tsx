'use client';
import { useState } from 'react';
import { useOrdens } from '@/hooks/useOrdens';

export function Filtro() {
  const { buscar } = useOrdens();
  const [id, setId] = useState<number | ''>('');

  return (
    <div className="border p-4 rounded flex gap-2 items-end">
      <div className="flex flex-col">
        <label>ID da Ordem</label>
        <input
          type="number"
          value={id}
          onChange={(e) => setId(Number(e.target.value))}
          className="border p-1 rounded"
        />
      </div>
      <button
        className="bg-yellow-500 text-white p-2 rounded"
        onClick={() => id && buscar(Number(id))}
      >
        Buscar
      </button>
    </div>
  );
}