import { useBoardContext } from '../../context/BoardContext'

export default function CardItem({ card, listId }) {
  const { handleDeleteCard, openChecklistModal } = useBoardContext()

  return (
    <div
      onClick={() => openChecklistModal(card)}
      className="cursor-pointer rounded-lg bg-gray-100 p-3 shadow"
    >
      <div className="flex items-center justify-between">
        <span>{card.name}</span>

        <button
          onClick={(e) => {
            e.stopPropagation()
            handleDeleteCard(card.id, listId)
          }}
          className="text-red-500"
        >
          ✕
        </button>
      </div>
    </div>
  )
}