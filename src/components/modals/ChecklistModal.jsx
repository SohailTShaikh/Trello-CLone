import { Modal, Button, Input, Card } from 'antd'
import { useEffect, useState } from 'react'
import { Checkbox, Progress } from 'antd'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchChecklists,
  addChecklist,
  removeChecklist,
  addCheckItem,
  removeCheckItem,
  toggleCheckItem,
} from '../../features/checklists/checklistThunk'

export default function ChecklistModal({ open, onClose, card }) {
  const [checklistName, setChecklistName] = useState('')
  const [itemNames, setItemNames] = useState({})
  const dispatch = useDispatch()

  const checklists = useSelector(
    (state) => state.checklists.checklists[card?.id] || [],
  )

  useEffect(() => {
    if (open && card) {
      dispatch(fetchChecklists(card.id))
    }
  }, [open, card, dispatch])

  const handleCreateChecklist = async () => {
    if (!checklistName.trim()) return

    try {
      await dispatch(
        addChecklist({
          cardId: card.id,
          name: checklistName,
        }),
      ).unwrap()

      setChecklistName('')
    } catch (error) {
      console.error(error)
    }
  }

  const handleDeleteChecklist = async (checklistId) => {
    try {
      await dispatch(removeChecklist(checklistId)).unwrap()
    } catch (error) {
      console.error(error)
    }
  }

  const handleCreateCheckItem = async (checklistId) => {
    const itemName = itemNames[checklistId]

    if (!itemName?.trim()) return

    try {
      await dispatch(
        addCheckItem({
          cardId: card.id,
          checklistId,
          itemName,
        }),
      ).unwrap()

      setItemNames((prev) => ({
        ...prev,
        [checklistId]: '',
      }))
    } catch (error) {
      console.error(error)
    }
  }

  const handleDeleteCheckItem = async (checklistId, checkItemId) => {
    try {
      await dispatch(
        removeCheckItem({
          cardId: card.id,
          checklistId,
          checkItemId,
        }),
      ).unwrap()
    } catch (error) {
      console.error(error)
    }
  }

  const handleToggleCheckItem = async (checkItem) => {
    try {
      await dispatch(
        toggleCheckItem({
          cardId: card.id,
          checkItemId: checkItem.id,
          state: checkItem.state === 'complete' ? 'incomplete' : 'complete',
        }),
      ).unwrap()
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <Modal
      title={<div className="w-full min-w-0 pr-6">{card?.name}</div>}
      open={open}
      footer={null}
      width={800}
      onCancel={onClose}
      styles={{
        body: {
          maxHeight: '70vh',
          overflowY: 'auto',
        },
      }}
    >
      <div className="space-y-4">
        <div className="flex gap-2">
          <Input
            placeholder="Checklist Name"
            value={checklistName}
            onChange={(e) => setChecklistName(e.target.value)}
          />

          <Button type="primary" onClick={handleCreateChecklist}>
            Create Checklist
          </Button>
        </div>

        {checklists.map((checklist) => (
          <Card
            key={checklist.id}
            bodyStyle={{ padding: 16, overflow: 'hidden' }}
          >
            <div className="mb-4 flex items-start justify-between gap-2">
              <h3 className="flex-1 min-w-0 wrap-break-word font-semibold">
                {checklist.name}
              </h3>

              <Button
                size="small"
                onClick={() => handleDeleteChecklist(checklist.id)}
              >
                Delete
              </Button>
            </div>

            <Progress
              percent={
                checklist.checkItems.length
                  ? Math.round(
                      (checklist.checkItems.filter(
                        (item) => item.state === 'complete',
                      ).length /
                        checklist.checkItems.length) *
                        100,
                    )
                  : 0
              }
            />

            <div className="mt-4 space-y-2">
              {checklist.checkItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-2"
                >
                  <div className="flex-1 min-w-0">
                    <Checkbox
                      checked={item.state === 'complete'}
                      onChange={() => handleToggleCheckItem(item)}
                      style={{
                        alignItems: 'flex-start',
                        whiteSpace: 'normal',
                        maxWidth: '100%',
                      }}
                    >
                      <span
                        style={{
                          display: 'inline',
                          whiteSpace: 'normal',
                          overflowWrap: 'anywhere',
                          wordBreak: 'break-word',
                        }}
                        className={
                          item.state === 'complete'
                            ? 'line-through text-gray-400'
                            : ''
                        }
                      >
                        {item.name}
                      </span>
                    </Checkbox>
                  </div>

                  <Button
                    size="small"
                    onClick={() => handleDeleteCheckItem(checklist.id, item.id)}
                  >
                    Delete
                  </Button>
                </div>
              ))}
            </div>

            <div className="mt-4 flex gap-2 w-full min-w-0 overflow-hidden">
              <Input
                className="flex-1 min-w-0"
                placeholder="Add Item"
                value={itemNames[checklist.id] || ''}
                onChange={(e) =>
                  setItemNames((prev) => ({
                    ...prev,
                    [checklist.id]: e.target.value,
                  }))
                }
              />

              <Button
                type="primary"
                onClick={() => handleCreateCheckItem(checklist.id)}
              >
                Add
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </Modal>
  )
}
