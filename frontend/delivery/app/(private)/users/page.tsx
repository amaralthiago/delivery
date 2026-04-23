'use client'

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { IMaskInput } from 'react-imask'

export default function UsersPage() {
    const router = useRouter()

    const [userName, setUserName] = useState('')
    const [userCpf, setUserCpf] = useState('')
    const [userEmail, setUserEmail] = useState('')
    const [userPhone, setUserPhone] = useState('')
    const [userStreet, setUserStreet] = useState('')
    const [userNumber, setUserNumber] = useState('')
    const [userComplement, setUserComplement] = useState('')
    const [userCep, setUserCep] = useState('')
    const [userNeighborhood, setUserNeighborhood] = useState('')
    const [userCity, setUserCity] = useState('')
    const [userState, setUserState] = useState('')

    useEffect(() => {
        setUserName(localStorage.getItem('user') || '')
        setUserCpf(localStorage.getItem('document') || '')
        setUserEmail(localStorage.getItem('email') || '')
        setUserPhone(localStorage.getItem('phone') || '')
        setUserStreet(localStorage.getItem('street') || '')
        setUserNumber(localStorage.getItem('number') || '')
        setUserComplement(localStorage.getItem('complement') || '')
        setUserCep(localStorage.getItem('zipcode') || '')
        setUserNeighborhood(localStorage.getItem('neighborhood') || '')
        setUserCity(localStorage.getItem('city') || '')
        setUserState(localStorage.getItem('state') || '')
    }, [])

    function toHome() {
        router.push('/home')
    }

    return (
        <div className="min-h-screen bg-white">
            <main className="max-w-3xl mx-auto px-6 py-10">

                {/* Dados pessoais */}
                <section className="space-y-6">
                    <h2 className="font-semibold text-gray-700">Dados pessoais</h2>

                    <Input label="Nome Completo" value={userName} disabled />

                    <div className="grid grid-cols-2 gap-4">
                        <MaskedInput label="CPF" mask="000.000.000-00" value={userCpf} disabled />
                        <MaskedInput label="Telefone" mask="(00)00000-0000" value={userPhone} onChange={setUserPhone} />
                    </div>

                    <Input label="E-mail" value={userEmail} onChange={setUserEmail} />
                </section>

                {/* Endereço */}
                <section className="space-y-6 mt-10">
                    <h2 className="font-semibold text-gray-700">Endereço</h2>

                    <MaskedInput label="CEP" mask="00000-000" value={userCep} onChange={setUserCep} />
                    <Input label="Endereço" value={userStreet} onChange={setUserStreet} />

                    <div className="grid grid-cols-2 gap-4">
                        <Input label="Número" value={userNumber} onChange={setUserNumber}/>
                        <Input label="Complemento" value={userComplement} onChange={setUserComplement}/>
                    </div>

                    <Input label="Bairro" value={userNeighborhood} onChange={setUserNeighborhood} />

                    <div className="grid grid-cols-2 gap-4">
                        <Input label="Cidade" value={userCity} onChange={setUserCity} />
                        <Select label="UF" value={userState} onChange={setUserState} />
                    </div>
                </section>

                <div className="mt-10">
                    <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-2 rounded-md transition">
                        Salvar
                    </button>
                    <button onClick={toHome} className="bg-gray-400 hover:bg-gray-500 text-white font-semibold px-8 py-2 rounded-md transition ml-2">
                        Cancelar
                    </button>
                </div>
            </main>
        </div>
    )
}

/* INPUT NORMAL */
function Input({
    label,
    value,
    onChange,
    disabled = false
}: {
    label: string
    value?: string
    onChange?: (value: string) => void
    disabled?: boolean
}) {
    return (
        <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">{label}</label>
            <input
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
                disabled={disabled}
                className="border border-gray-300 rounded-full px-4 py-2 outline-none focus:ring-2 focus:ring-orange-400 transition disabled:bg-gray-100 text-black"
            />
        </div>
    )
}

/* INPUT COM MÁSCARA */
function MaskedInput({
    label,
    mask,
    value,
    onChange,
    disabled = false
}: {
    label: string
    mask: string
    value?: string
    onChange?: (value: string) => void
    disabled?: boolean
}) {
    return (
        <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">{label}</label>

            <IMaskInput
                mask={mask}
                value={value}
                onAccept={(val) => onChange?.(val as string)}
                disabled={disabled}
                className="border border-gray-300 rounded-full px-4 py-2 outline-none focus:ring-2 focus:ring-orange-400 transition disabled:bg-gray-100  text-black"
            />
        </div>
    )
}

/* SELECT */
function Select({
    label,
    value,
    onChange
}: {
    label: string
    value?: string
    onChange?: (value: string) => void
}) {
    return (
        <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">{label}</label>
            <select
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
                className="border border-gray-300 rounded-full px-4 py-2 outline-none focus:ring-2 focus:ring-orange-400 transition  text-black"
            >
                <option value="">Selecione</option>
                <option value="SC">SC</option>
                <option value="PR">PR</option>
                <option value="RS">RS</option>
            </select>
        </div>
    )
}