
import { Card, Button } from "antd";
import CardItem from "./CardItem";

function ListColumn({
    list,
    cards,
    onDeleteList,
    onAddCard,
    onDeleteCard,
    onOpenChecklist,
}) {
    return (
        <Card
            className="min-w-[300px] shrink-0"
            title={list.name}
            extra={
                <Button
                    size="small"
                    onClick={() =>
                        onDeleteList(list.id)
                    }
                >
                    Delete
                </Button>
            }
        >
            <div className="space-y-2">
                {cards?.map((card) => (
                    <CardItem
                        key={card.id}
                        card={card}
                        listId={list.id}
                        onDelete={onDeleteCard}
                        onOpenChecklist={
                            onOpenChecklist
                        }
                    />
                ))}
            </div>

            <button
                onClick={() =>
                    onAddCard(list.id)
                }
                className="mt-3 w-full rounded-md p-2 text-left text-gray-600 hover:bg-gray-100"
            >
                + Add a card
            </button>
        </Card>
    );
}

export default ListColumn;