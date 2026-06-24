// src/context/BoardContext.jsx
import { createContext, useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getLists, createList, deleteList } from '../services/listService'
import { getCards, createCard, deleteCard } from '../services/cardService'
import { getBoard } from '../services/boardService'
import { toast } from 'react-toastify'

const BoardContext = createContext()

export function BoardProvider({ children }) {
  const { boardId } = useParams()
  const [lists, setLists] = useState([])
  const [cards, setCards] = useState({})
  const [boardName, setBoardName] = useState('')
  const [selectedCard, setSelectedCard] = useState(null)
  const [checklistModalOpen, setChecklistModalOpen] = useState(false)

  const fetchCards = async (listId) => {
    try {
      const data = await getCards(listId)
      setCards((prev) => ({ ...prev, [listId]: data }))
    } catch {
      toast.error('Failed to fetch cards')
    }
  }

  const fetchLists = async () => {
    try {
      const data = await getLists(boardId)
      setLists(data)
      data.forEach((list) => fetchCards(list.id))
    } catch {
      toast.error('Failed to fetch list')
    }
  }

  useEffect(() => {
    const fetchBoard = async () => {
      try {
        const data = await getBoard(boardId)
        setBoardName(data.name)
      } catch {
        toast.error('Failed to fetch board')
      }
    }
    fetchBoard()
    fetchLists()
  }, [boardId])

  const handleCreateList = async (listName) => {
    try {
      await createList(boardId, listName)
      fetchLists()
    } catch {
      toast.error('Failed to create list')
    }
  }

  const handleDeleteList = async (listId) => {
    try {
      await deleteList(listId)
      fetchLists()
    } catch {
      toast.error('Failed to delete list')
    }
  }

  const handleCreateCard = async (listId, cardName) => {
    try {
      await createCard(listId, cardName)
      fetchCards(listId)
    } catch {
      toast.error('Failed to create card')
    }
  }

  const handleDeleteCard = async (cardId, listId) => {
    try {
      await deleteCard(cardId)
      fetchCards(listId)
    } catch {
      toast.error('Failed to delete card')
    }
  }

  const openChecklistModal = (card) => {
    setSelectedCard(card)
    setChecklistModalOpen(true)
  }

  const closeChecklistModal = () => {
    setChecklistModalOpen(false)
  }

  return (
    <BoardContext.Provider
      value={{
        lists,
        cards,
        boardName,
        selectedCard,
        checklistModalOpen,
        handleCreateList,
        handleDeleteList,
        handleCreateCard,
        handleDeleteCard,
        openChecklistModal,
        closeChecklistModal,
      }}
    >
      {children}
    </BoardContext.Provider>
  )
}

export function useBoardContext() {
  return useContext(BoardContext)
}