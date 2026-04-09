'use client';
import { useOrdens } from '@/hooks/useOrdens';

export function OrdemCard({ ordem }: any) {
    const { mudarStatus } = useOrdens();

    return (
        <div className="border p-3 rounded flex flex-col gap-1">
            <p>#{ordem.id}</p>
            <p>Nome: {ordem.cliente}</p>
            <p>Descrição: {ordem.descricao}</p>
            <p>Status: {ordem.status}</p>
            <p>Valor Estimado: R$ {ordem.valor_estimado}</p>
            <p>Data Criação: {new Date(ordem.data_criacao).toLocaleDateString()}</p>
            <select
                value={ordem.status}
                onChange={(e) => mudarStatus(ordem.id, e.target.value)}
                className="border p-1 rounded"
            >
                <option>Aberta</option>
                <option>Em andamento</option>
                <option>Concluída</option>
                <option>Cancelada</option>
            </select>
        </div>
    );
}