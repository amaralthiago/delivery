'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { IMaskInput } from 'react-imask'
import { userService } from '@/services/userService'

export default function CreateUserPage() {
    const router = useRouter()

    const [form, setForm] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        cpf: '',
        phone: '',
        street: '',
        number: '',
        complement: '',
        city: '',
        neighborhood: '',
        state: '',
        zipCode: ''
    })

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    function update(field: string, value: string) {
        setForm(prev => ({ ...prev, [field]: value }))
    }

    async function handleSubmit() {
        setError('')
        setSuccess('')

        if (form.password !== form.confirmPassword) {
            setError('As senhas não coincidem')
            return
        }

        setLoading(true)

        try {
            const payload = {
                fullName: form.fullName,
                email: form.email,
                password: form.password,
                cpf: form.cpf.replace(/\D/g, ''),
                phone: form.phone.replace(/\D/g, ''),
                street: form.street,
                number: form.number,
                complement: form.complement,
                neighborhood: form.neighborhood,
                city: form.city,
                state: form.state,
                zipCode: form.zipCode.replace(/\D/g, '')
            }

            console.log('payload', payload)

            await userService.createUser(payload)

            setSuccess('Cadastro realizado com sucesso!')

            setTimeout(() => {
                router.push('/login')
            }, 3000)

        } catch (err: any) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-3xl mx-auto p-6 space-y-6">

            <h1 className="text-2xl font-bold text-orange-500">Cadastro</h1>

            {error && <p className="text-red-500">{error}</p>}
            {success && <p className="text-green-600">{success}</p>}

            <Input label="Nome" value={form.fullName} onChange={v => update('fullName', v)} />

            <div className="grid grid-cols-2 gap-4">
                <Masked label="CPF" mask="000.000.000-00" value={form.cpf} onChange={v => update('cpf', v)} />
                <Masked label="Telefone" mask="(00)00000-0000" value={form.phone} onChange={v => update('phone', v)} />
            </div>

            <Input label="Email" value={form.email} onChange={v => update('email', v)} />

            <Masked label="CEP" mask="00000-000" value={form.zipCode} onChange={v => update('zipCode', v)} />
            <Input label="Endereço" value={form.street} onChange={v => update('street', v)} />

            <div className="grid grid-cols-2 gap-4">
                <Input label="Número" value={form.number} onChange={v => update('number', v)} />
                <Input label="Complemento" value={form.complement} onChange={v => update('complement', v)} />
            </div>

            <Input label="Bairro" value={form.neighborhood} onChange={v => update('neighborhood', v)} />

            <div className="grid grid-cols-2 gap-4">
                <Input label="Cidade" value={form.city} onChange={v => update('city', v)} />
                <Input label="UF" value={form.state} onChange={v => update('state', v)} />
            </div>

            {/* SENHA */}
            <Password label="Senha" value={form.password} onChange={v => update('password', v)} />
            <Password label="Confirmar Senha" value={form.confirmPassword} onChange={v => update('confirmPassword', v)} />

            <button
                onClick={handleSubmit}
                className="bg-orange-500 text-white px-6 py-2 rounded"
                disabled={loading}
            >
                {loading ? 'Salvando...' : 'Cadastrar'}
            </button>
        </div>
    )
}

function Input({ label, value, onChange }: any) {
    return (
        <div>
            <label>{label}</label>
            <input value={value} onChange={e => onChange(e.target.value)} className="border w-full p-2 rounded" />
        </div>
    )
}

function Masked({ label, mask, value, onChange }: any) {
    return (
        <div>
            <label>{label}</label>
            <IMaskInput mask={mask} value={value} onAccept={onChange} className="border w-full p-2 rounded" />
        </div>
    )
}

function Password({ label, value, onChange }: any) {
    const [show, setShow] = useState(false)

    return (
        <div>
            <label>{label}</label>
            <div className="flex">
                <input
                    type={show ? 'text' : 'password'}
                    value={value}
                    onChange={e => onChange(e.target.value)}
                    className="border w-full p-2 rounded-l"
                />
                <button onClick={() => setShow(!show)} className="bg-gray-200 px-3 rounded-r">
                    {show ? 'Ocultar' : 'Ver'}
                </button>
            </div>
        </div>
    )
}