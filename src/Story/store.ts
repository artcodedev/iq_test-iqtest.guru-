import { createStore } from 'zustand/vanilla'
import { persist } from 'zustand/middleware'



export type DataVar = {
    email: string | null
    modal: boolean
    full_name: string | null
    res_test: number | null
}

export type FuncDataVar = {
    setEmeil: (data: string) => void
    setModal: (data: boolean) => void
    setFullName: (data: string) => void
    setResTest: (data: number) => void
}

export const useStepsStore = createStore<DataVar & FuncDataVar>()(
    persist(
        (set) => ({
            email: null,
            modal: true,
            full_name: null,
            res_test: null,

           setEmeil: (q) => set(() => ({ email: q })),
           setModal: (q) => set(() => ({ modal: q })),
           setFullName: (q) => set(() => ({ full_name: q })),
           setResTest: (q) => set(() => ({ res_test: q }))

        }),
        { name: 'iq_lab_v1' },
    ),
)
