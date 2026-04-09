'use client';
import { OrdemForm } from '@/components/OrdemForm';
import { OrdemCard } from '@/components/OrdemCard';
import { Filtro } from '@/components/Filtros';
import { useOrdens } from '@/hooks/useOrdens';

export default function Page() {
  const { ordens, carregar } = useOrdens();

  return (
    <div className="p-4 flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Gerenciamento de Ordens</h1>

      {/* Formulário para criar nova ordem */}
      <OrdemForm />

      {/* Filtro de ordens */}
      <Filtro />

      {/* Botão para buscar todas as ordens */}
      <button
        className="bg-blue-500 text-white p-2 rounded"
        onClick={carregar}
      >
        Buscar todas as ordens
      </button>

      {/* Lista de ordens */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ordens.map((ordem: any, idx: number) => (
          <OrdemCard key={ordem.id ?? idx} ordem={ordem} />
        ))}
      </div>
    </div>
  );
}