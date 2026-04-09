'use client';

import { useState } from 'react';
import { useOrdens } from '@/hooks/useOrdens';

export function LoginModal() {
  const { login } = useOrdens();
  const [username, setUsername] = useState('');

  async function handleLogin() {
    await login(username);
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-80">
        <h2 className="mb-4 text-lg">Login</h2>

        <input
          className="border w-full p-2 mb-3"
          placeholder="Usuário"
          onChange={(e) => setUsername(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="bg-blue-500 text-white w-full p-2"
        >
          Entrar
        </button>
      </div>
    </div>
  );
}