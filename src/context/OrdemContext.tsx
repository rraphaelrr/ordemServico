'use client';

import { createContext, useState, useEffect } from 'react';
import * as api from '@/services/api';

export const OrdensContext = createContext<any>(null);

export function OrdensProvider({ children }: any) {
    const [ordens, setOrdens] = useState<any[]>([]);
    const [token, setToken] = useState<string | null>(null);

    
    async function login(username: string) {
        const res = await api.login(username);
        setToken(res.access_token);
        localStorage.setItem('token', res.access_token);
    }

    async function carregar() {
        if (!token) return;

        try {
            const data = await api.listar(token);
            const ordensCorrigidas = data.map((o: any) => ({
                ...o,
                valor_estimado: Number(o.valor_estimado),
                status: o.status ?? 'Aberta',
                data_criacao: o.data_criacao ?? new Date().toISOString(),
            }));
            setOrdens(ordensCorrigidas);
        } catch (err) {
            console.error('Erro ao carregar ordens', err);
            setOrdens([]);
        }
    }

    async function adicionar(ordem: any) {
        if (!token) return;

        try {
            await api.criar({
                cliente: ordem.cliente,
                descricao: ordem.descricao,
                valor_estimado: Number(ordem.valor_estimado),
            }, token);

            
            carregar();
        } catch (err) {
            console.error('Erro ao adicionar ordem', err);
        }
    }

    async function buscar(id: number) {
        if (!token) return;

        try {
            const ordem = await api.buscarPorId(id, token);

            const ordemCorrigida = {
                ...ordem,
                valor_estimado: Number(ordem.valor_estimado),
                status: ordem.status ?? 'Aberta',
                data_criacao: ordem.data_criacao ?? new Date().toISOString(),
            };

            setOrdens([ordemCorrigida]);
        } catch (err: any) {
            console.warn(`Ordem com ID ${id} não encontrada.`);
            setOrdens([]);
        }
    }

    async function mudarStatus(id: number, status: string) {
        if (!token) return;

        try {
            await api.atualizarStatus(id, status, token);

            
            setOrdens((prev) =>
                prev.map((o) => (o.id === id ? { ...o, status } : o))
            );
        } catch (err) {
            console.error('Erro ao atualizar status', err);
        }
    }

    useEffect(() => {
        const saved = localStorage.getItem('token');
        if (saved) setToken(saved);
    }, []);

    useEffect(() => {
        if (token) carregar();
    }, [token]);

    return (
        <OrdensContext.Provider
            value={{
                ordens,
                adicionar,
                login,
                token,
                buscar,
                mudarStatus,
                carregar,
            }}
        >
            {children}
        </OrdensContext.Provider>
    );
}