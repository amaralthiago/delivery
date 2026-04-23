'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
        headers: { 'Content-Type': 'application/json' }
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error)
        setLoading(false)
        return
      }

      localStorage.setItem('user', data.fullName)
      localStorage.setItem('email', data.email)
      localStorage.setItem('document', data.cpf)
      localStorage.setItem('state', data.state)
      localStorage.setItem('city', data.city)
      localStorage.setItem('street', data.street)
      localStorage.setItem('number', data.number)
      localStorage.setItem('complement', data.complement)
      localStorage.setItem('phone', data.phone)
      localStorage.setItem('neighborhood', data.neighborhood)
      localStorage.setItem('zipcode', data.zipCode)

      setSuccess(true)

      setTimeout(() => {
        router.push('/home')
      }, 800)

    } catch (err: any) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-black to-gray-500">

      <div className="flex w-[900px] h-[500px] bg-black rounded-xl overflow-hidden shadow-2xl">

        <div className="flex-1 bg-white flex items-center justify-center">
          <img src="/logo.svg" alt="login" className="w-[70%]" />
        </div>

        <div className="flex-1 bg-black flex items-center justify-center">
          <div className="w-[320px] text-center">

            <h1 className="text-2xl font-bold mb-5">Bem Vindo</h1>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                className="p-3 rounded-md bg-gray-200 text-black outline-none focus:ring-2 focus:ring-sky-500"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <input
                type="password"
                className="p-3 rounded-md bg-gray-200 text-black outline-none focus:ring-2 focus:ring-sky-500"
                placeholder="Senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="submit"
                disabled={loading}
                className={`p-3 rounded-md text-white transition flex items-center justify-center gap-2
                ${success ? 'bg-green-500' : 'bg-sky-500 hover:bg-sky-600'}
                ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {loading && !success && (
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                )}

                {success ? 'Sucesso!' : loading ? 'Entrando...' : 'Entrar'}
              </button>
            </form>

            {error && (
              <p className="text-red-500 mt-3 text-sm">{error}</p>
            )}

            <p className="mt-3 text-sm">
              Não tem conta? <a href="/users/create" className="text-sky-600">Cadastrar</a>
            </p>

          </div>
        </div>

      </div>

    </div>
  )
}