const BASE = 'http://localhost:3000';

export async function listar(token: string) {
  const res = await fetch(`${BASE}/ordens`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function buscarPorId(id: number, token: string) {
    if (!id || !token) throw new Error('ID ou token inválido');

    const res = await fetch(`${BASE}/ordens/${id}`, {
        method: 'PATCH',
        headers: { 
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
    });

    if (!res.ok) {
        throw new Error(`Ordem com ID ${id} não encontrada (status ${res.status})`);
    }

    const data = await res.json();

    return {
        ...data,
        valor_estimado: Number(data.valor_estimado),
        status: data.status ?? 'Aberta',
        data_criacao: data.data_criacao ?? new Date().toISOString()
    };
}
export async function criar(data: any, token: string) {
  await fetch(`${BASE}/ordens`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
}

export async function atualizarStatus(id: number, status: string, token: string) {
  await fetch(`${BASE}/ordens/${id}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });
}

export async function login(username: string) {
  const res = await fetch(`${BASE}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username }),
  });

  if (!res.ok) {
    throw new Error('Falha no login');
  }

  return res.json(); 
}