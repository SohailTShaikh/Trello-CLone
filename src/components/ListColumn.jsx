import { Card, Button } from 'antd'
import CardItem from './items/CardItem'
import { useBoardContext } from '../context/BoardContext'

export default function ListColumn({ list, onAddCard }) {
  const { cards, handleDeleteList } = useBoardContext()

  return (
    <Card
      className="min-w-75 shrink-0"
      title={list.name}
      extra={
        <Button size="small" onClick={() => handleDeleteList(list.id)}>
          Delete
        </Button>
      }
    >
      <div className="space-y-2">
        {cards[list.id]?.map((card) => (
          <CardItem key={card.id} card={card} listId={list.id} />
        ))}
      </div>

      <Button
        onClick={() => onAddCard(list.id)}
        className="mt-3 w-full rounded-md p-2 text-left text-gray-600 hover:bg-gray-100"
      >
        + Add a card
      </Button>
    </Card>
  )
}
