import { useContext } from 'react'
import { NavigationContext, type NavigationContextValue } from '../context/navigationContext'

export function useSectionNavigation(): NavigationContextValue {
  const context = useContext(NavigationContext)
  if (!context) throw new Error('useSectionNavigation must be used inside <NavigationProvider>')
  return context
}
