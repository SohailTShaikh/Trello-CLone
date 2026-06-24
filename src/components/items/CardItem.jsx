import { Button } from 'antd'

export default function CardItem({ card, listId, onDelete, onOpenChecklist }) {
  return (
    <div
      onClick={() => onOpenChecklist(card)}
      className="cursor-pointer rounded-lg bg-gray-100 p-3 shadow"
    >
      <div className="flex items-center justify-between">
        <span>{card.name}</span>

        <Button
          onClick={(e) => {
            e.stopPropagation()
            onDelete(card.id, listId)
          }}
          className="text-red-500"
        >
          ✕
        </Button>
      </div>
    </div>
  )
}
