'use client';
import { useState } from 'react';
import { useOrdens } from '@/hooks/useOrdens';

export function OrdemForm() {
  const { adicionar } = useOrdens();

  const [form, setForm] = useState({
    cliente: '',
    descricao: '',
    valor_estimado: 0,
  });

  function handle(e: any) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function submit(e: any) {
    e.preventDefault();
    adicionar({
      cliente: form.cliente,
      descricao: form.descricao,
      valor_estimado: Number(form.valor_estimado),
    });
    setForm({ cliente: '', descricao: '', valor_estimado: 0 });
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-2 border p-4 rounded">
      <h2 className="font-bold">Criar Ordem</h2>
      <input name="cliente" placeholder="Cliente" value={form.cliente} onChange={handle} />
      <input name="descricao" placeholder="Descrição" value={form.descricao} onChange={handle} />
      <input name="valor_estimado" type="number" value={form.valor_estimado} onChange={handle} />
      <button className="bg-green-500 text-white p-2 rounded">Criar</button>
    </form>
  );
}