'use client'

import { createContext, type ReactNode, useContext, useMemo, useState } from 'react'

type Choice = {
  /** Index of the open destination tab. */
  tab: number
  /** Opens a tab and closes any search. */
  setTab: (tab: number) => void
  search: string
  setSearch: (text: string) => void
  /** Destination chosen in the form, by name. */
  destination: string
  setDestination: (name: string) => void
}

const Context = createContext<Choice>({ tab: 0, setTab: () => {}, search: '', setSearch: () => {}, destination: '', setDestination: () => {} })

/** Links the map, the school list and the form: picking a country in one carries over to the others. */
export function ChoiceProvider({ children }: { children: ReactNode }) {
  const [tab, open] = useState(0)
  const [search, setSearch] = useState('')
  const [destination, setDestination] = useState('')
  const value = useMemo(() => {
    const setTab = (i: number) => {
      open(i)
      setSearch('')
    }
    return { tab, setTab, search, setSearch, destination, setDestination }
  }, [tab, search, destination])
  return <Context.Provider value={value}>{children}</Context.Provider>
}

export const useChoice = () => useContext(Context)
