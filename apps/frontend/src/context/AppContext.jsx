import { createContext } from 'react'

/** @type {import('react').Context<import('./AppProvider').AppContextValue|null>} */
const AppContext = createContext(null)

export default AppContext