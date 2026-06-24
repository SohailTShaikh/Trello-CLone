import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Card } from 'antd'
import { BoardProvider, useBoardContext } from '../context/BoardContext'
import ListColumn from '../components/ListColumn'
import CreateListModal from '../components/modals/CreateListModal'
import CreateCardModal from '../components/modals/CreateCardModal'
import ChecklistModal from '../components/modals/ChecklistModal'

function BoardDetailsContent() {
  const {
    lists,
    boardName,
    selectedCard,
    checklistModalOpen,
    handleCreateList,
    closeChecklistModal,
  } = useBoardContext()

  const [open, setOpen] = useState(false)
  const [listName, setListName] = useState('')
  const [cardName, setCardName] = useState('')
  const [cardModalOpen, setCardModalOpen] = useState(false)
  const [selectedListId, setSelectedListId] = useState(null)

  const onCreateList = async () => {
    if (!listName.trim()) return
    await handleCreateList(listName)
    setListName('')
    setOpen(false)
  }

  const onCreateCard = async () => {
    if (!cardName.trim()) return
    await handleCreateCard(selectedListId, cardName)
    setCardName('')
    setCardModalOpen(false)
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
                onAddCard={(listId) => {
                  setSelectedListId(listId)
                  setCardModalOpen(true)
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
        onCreate={onCreateList}
        onClose={() => {
          setOpen(false)
          setListName('')
        }}
      />

      <CreateCardModal
        open={cardModalOpen}
        cardName={cardName}
        setCardName={setCardName}
        onCreate={onCreateCard}
        onClose={() => {
          setCardModalOpen(false)
          setCardName('')
        }}
      />

      <ChecklistModal
        open={checklistModalOpen}
        onClose={closeChecklistModal}
        card={selectedCard}
      />
    </>
  )
}

export default function BoardDetailsPage() {
  return (
    <BoardProvider>
      <BoardDetailsContent />
    </BoardProvider>
  )
}
