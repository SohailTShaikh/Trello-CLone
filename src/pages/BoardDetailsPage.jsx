import { useEffect, useState } from 'react'
import { Card } from 'antd'
import { useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

import ChecklistModal from '../components/modals/ChecklistModal'
import ListColumn from '../components/ListColumn'
import CreateListModal from '../components/modals/CreateListModal'
import CreateCardModal from '../components/modals/CreateCardModal'

import { getBoard } from '../services/boardService'
import { toast } from 'react-toastify'
import { useDispatch, useSelector } from 'react-redux'
import { fetchLists, addList, removeList } from '../features/lists/listThunk'
import { fetchCards, addCard, removeCard } from '../features/cards/cardThunk'

export default function BoardDetailsPage() {
  const { boardId } = useParams()

  const [open, setOpen] = useState(false)
  const [listName, setListName] = useState('')
  const [cardName, setCardName] = useState('')
  const [selectedListId, setSelectedListId] = useState(null)
  const [cardModalOpen, setCardModalOpen] = useState(false)
  const [selectedCard, setSelectedCard] = useState(null)
  const [checklistModalOpen, setChecklistModalOpen] = useState(false)
  const [boardName, setBoardName] = useState('')

  const dispatch = useDispatch()
  const { lists } = useSelector((state) => state.lists)
  const { cards } = useSelector((state) => state.cards)

  const fetchBoard = async () => {
    try {
      const data = await getBoard(boardId)
      setBoardName(data.name)
    } catch {
      toast.error('Failed to fetch board')
    }
  }

  useEffect(() => {
    fetchBoard()

    dispatch(fetchLists(boardId))
  }, [boardId, dispatch])

  const handleCreateList = async () => {
    if (!listName.trim()) return

    try {
      await dispatch(
        addList({
          boardId,
          name: listName,
        }),
      ).unwrap()

      setListName('')
      setOpen(false)

      toast.success('List created')
    } catch (error) {
      toast.error(error)
    }
  }

  const handleDeleteList = async (listId) => {
    try {
      await dispatch(
        removeList({
          boardId,
          listId,
        }),
      ).unwrap()

      toast.success('List deleted')
    } catch (error) {
      toast.error(error)
    }
  }

  useEffect(() => {
    lists.forEach((list) => {
      dispatch(fetchCards(list.id))
    })
  }, [lists, dispatch])

  const handleCreateCard = async () => {
    if (!cardName.trim()) return

    try {
      await dispatch(
        addCard({
          listId: selectedListId,
          name: cardName,
        }),
      ).unwrap()

      setCardName('')
      setCardModalOpen(false)

      toast.success('Card created')
    } catch (error) {
      toast.error(error)
    }
  }

  const handleDeleteCard = async (cardId, listId) => {
    try {
      await dispatch(
        removeCard({
          cardId,
          listId,
        }),
      ).unwrap()

      toast.success('Card deleted')
    } catch (error) {
      toast.error(error)
    }
  }

  return (
    <>
      <Helmet>
        <title>{boardName ? `${boardName} | Trello` : 'Trello'}</title>
      </Helmet>

      <div className="h-[calc(100vh-64px)] bg-[#135486]">
        <div className="h-full overflow-x-auto overflow-y-hidden p-4">
          <div className="flex min-w-max items-start gap-4">
            {lists.map((list) => (
              <ListColumn
                key={list.id}
                list={list}
                cards={cards[list.id]}
                onDeleteList={handleDeleteList}
                onAddCard={(listId) => {
                  setSelectedListId(listId)

                  setCardModalOpen(true)
                }}
                onDeleteCard={handleDeleteCard}
                onOpenChecklist={(card) => {
                  setSelectedCard(card)

                  setChecklistModalOpen(true)
                }}
              />
            ))}

            <Card
              hoverable
              onClick={() => setOpen(true)}
              className="min-w-75 cursor-pointer"
            >
              + Add Another List
            </Card>
          </div>
        </div>
      </div>

      <CreateListModal
        open={open}
        listName={listName}
        setListName={setListName}
        onCreate={handleCreateList}
        onClose={() => {
          setOpen(false)
          setListName('')
        }}
      />

      <CreateCardModal
        open={cardModalOpen}
        cardName={cardName}
        setCardName={setCardName}
        onCreate={handleCreateCard}
        onClose={() => {
          setCardModalOpen(false)

          setCardName('')
        }}
      />

      <ChecklistModal
        open={checklistModalOpen}
        onClose={() => setChecklistModalOpen(false)}
        card={selectedCard}
      />
    </>
  )
}
