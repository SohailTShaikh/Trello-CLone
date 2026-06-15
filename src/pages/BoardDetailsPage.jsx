import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card, Modal, Input, Button } from "antd";
import ChecklistModal from "../components/ChecklistModal";

import {
    getLists,
    createList,
    deleteList,
} from "../services/listService";

import {
    getCards,
    createCard,
    deleteCard,
} from "../services/cardService";

function BoardDetailsPage() {
    const { boardId } = useParams();

    const [lists, setLists] = useState([]);
    const [open, setOpen] = useState(false);
    const [listName, setListName] = useState("");

    const [cards, setCards] = useState({});
    const [cardName, setCardName] = useState("");
    const [selectedListId, setSelectedListId] = useState(null);
    const [cardModalOpen, setCardModalOpen] = useState(false);

    const [selectedCard, setSelectedCard] = useState(null);
    const [checklistModalOpen, setChecklistModalOpen] = useState(false);

    const fetchCards = async (listId) => {
        try {
            const data = await getCards(listId);

            setCards((prev) => ({
                ...prev,
                [listId]: data,
            }));
        } catch (error) {
            console.log(error);
        }
    };

    const fetchLists = async () => {
        try {
            const data = await getLists(boardId);

            setLists(data);

            data.forEach((list) => {
                fetchCards(list.id);
            });
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchLists();
    }, [boardId]);

    const handleCreateList = async () => {
        if (!listName.trim()) return;

        try {
            await createList(boardId, listName);

            setListName("");
            setOpen(false);

            fetchLists();
        } catch (error) {
            console.log(error);
        }
    };

    const handleDeleteList = async (listId) => {
        try {
            await deleteList(listId);
            fetchLists();
        } catch (error) {
            console.log(error);
        }
    };

    const handleCreateCard = async () => {
        if (!cardName.trim()) return;

        try {
            await createCard(selectedListId, cardName);

            setCardName("");
            setCardModalOpen(false);

            fetchCards(selectedListId);
        } catch (error) {
            console.log(error);
        }
    };

    const handleDeleteCard = async (cardId, listId) => {
        try {
            await deleteCard(cardId);

            fetchCards(listId);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <>
            <div className="h-[calc(100vh-64px)] bg-[#135486]">
                <div className="h-full overflow-x-auto overflow-y-hidden p-4">
                    <div className="flex min-w-max items-start gap-4">
                        {lists.map((list) => (
                            <Card
                                key={list.id}
                                className="min-w-[300px] shrink-0"
                                title={list.name}
                                extra={
                                    <Button
                                        size="small"
                                        onClick={() =>
                                            handleDeleteList(list.id)
                                        }
                                    >
                                        Delete
                                    </Button>
                                }
                            >
                                <div className="space-y-2">
                                    {cards[list.id]?.map((card) => (
                                        <div
                                            key={card.id}
                                            onClick={() => {
                                                setSelectedCard(card);
                                                setChecklistModalOpen(true);
                                            }}
                                            className="rounded-lg bg-gray-100 p-3 shadow"
                                        >
                                            <div className="flex items-center justify-between">
                                                <span>
                                                    {card.name}
                                                </span>

                                                <button
                                                    onClick={() =>
                                                        handleDeleteCard(
                                                            card.id,
                                                            list.id
                                                        )
                                                    }
                                                    className="text-red-500"
                                                >
                                                    ✕
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <button
                                    onClick={() => {
                                        setSelectedListId(
                                            list.id
                                        );
                                        setCardModalOpen(
                                            true
                                        );
                                    }}
                                    className="mt-3 w-full rounded-md p-2 text-left text-gray-600 hover:bg-gray-100"
                                >
                                    + Add a card
                                </button>
                            </Card>
                        ))}

                        <Card
                            hoverable
                            onClick={() => setOpen(true)}
                            className="min-w-[300px] cursor-pointer"
                        >
                            + Add Another List
                        </Card>
                    </div>
                </div>
            </div>

            <Modal
                title="Create List"
                open={open}
                onOk={handleCreateList}
                onCancel={() => {
                    setOpen(false);
                    setListName("");
                }}
            >
                <Input
                    placeholder="List Name"
                    value={listName}
                    onChange={(e) =>
                        setListName(e.target.value)
                    }
                />
            </Modal>

            <Modal
                title="Create Card"
                open={cardModalOpen}
                onOk={handleCreateCard}
                onCancel={() => {
                    setCardModalOpen(false);
                    setCardName("");
                }}
            >
                <Input
                    placeholder="Card Name"
                    value={cardName}
                    onChange={(e) =>
                        setCardName(e.target.value)
                    }
                />
            </Modal>

            <Modal
                title="Create Card"
                open={cardModalOpen}
                onOk={handleCreateCard}
                onCancel={() => {
                    setCardModalOpen(false);
                    setCardName("");
                }}
            >
                <Input
                    placeholder="Card Name"
                    value={cardName}
                    onChange={(e) =>
                        setCardName(e.target.value)
                    }
                />
            </Modal>

            <ChecklistModal
                open={checklistModalOpen}
                onClose={() =>
                    setChecklistModalOpen(false)
                }
                card={selectedCard}
            />
        </>
    );
}

export default BoardDetailsPage;