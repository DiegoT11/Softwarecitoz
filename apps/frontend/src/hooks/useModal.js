import { useState, useCallback } from 'react'

/**
 * Hook reutilizable para controlar la visibilidad y los datos de un modal.
 *
 * @param {boolean} initialState - Estado inicial del modal.
 * @returns {{
 *   isOpen: boolean,
 *   modalData: any,
 *   openModal: (data?: any) => void,
 *   closeModal: () => void,
 *   toggleModal: () => void
 * }}
 */
export function useModal(initialState = false) {
  const [isOpen, setIsOpen] = useState(initialState)
  const [modalData, setModalData] = useState(null)

  const openModal = useCallback((data = null) => {
    setModalData(data)
    setIsOpen(true)
  }, [])

  const closeModal = useCallback(() => {
    setIsOpen(false)
    setModalData(null)
  }, [])

  const toggleModal = useCallback(() => {
    setIsOpen((previous) => {
      if (previous) {
        setModalData(null)
      }

      return !previous
    })
  }, [])

  return {
    isOpen,
    modalData,
    openModal,
    closeModal,
    toggleModal,
  }
}
