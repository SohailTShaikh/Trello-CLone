import { useEffect, useState } from "react";
import { Card } from "antd";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";

import ChecklistModal from "../components/modals/ChecklistModal";
import ListColumn from "../components/ListColumn";
import CreateListModal from "../components/modals/CreateListModal";
import CreateCardModal from "../components/modals/CreateCardModal";

import { getLists, createList, deleteList, } from "../services/listService";
import { getCards, createCard, deleteCard, } from "../services/cardService";
import { getBoard } from "../services/boardService";
import { toast } from "react-toastify";

export default function BoardDetailsPage() {
    const { boardId } = useParams();
    const [lists, setLists] = useState([]);
    const [cards, setCards] = useState({});

    const [open, setOpen] = useState(false);
    const [listName, setListName] = useState("");
    const [cardName, setCardName] = useState("");
    const [selectedListId, setSelectedListId] = useState(null);
    const [cardModalOpen, setCardModalOpen] = useState(false);
    const [selectedCard, setSelectedCard] = useState(null);
    const [checklistModalOpen, setChecklistModalOpen] = useState(false);
    const [boardName, setBoardName] = useState("");

    const fetchBoard = async () => {
        try {
            const data = await getBoard(boardId);
            setBoardName(data.name);
        } catch {
            toast.error("Failed to fetch board");
         }
    };

    const fetchCards = async (listId) => {
        try {
            const data = await getCards(listId);

            setCards((prev) => ({ ...prev, [listId]: data }));
        } catch {
            toast.error("Failed to fetch cards");
        }
    };

    const fetchLists = async () => {
        try {
            const data = await getLists(boardId);

            setLists(data);

            data.forEach((list) => fetchCards(list.id));
        } catch {
            toast.error("Failed to fetch list");
        }
    };

    useEffect(() => {
        fetchBoard();
        fetchLists();
    }, [boardId]);

    const handleCreateList = async () => {
        if (!listName.trim())
            return;

        await createList(boardId, listName);

        setListName("");
        setOpen(false);

        fetchLists();
    };

    const handleDeleteList = async (listId) => {
        await deleteList(listId);
        fetchLists();
    };

    const handleCreateCard =
        async () => {
            if (!cardName.trim())
                return;

            await createCard(selectedListId, cardName);

            setCardName("");
            setCardModalOpen(false);

            fetchCards(selectedListId);
        };

    const handleDeleteCard = async (cardId, listId) => {
        await deleteCard(cardId);

        fetchCards(listId);
    };

    return (
        <>
            <Helmet>
                <title>{boardName ? `${boardName} | Trello` : "Trello"}</title>
            </Helmet>

            <div className="h-[calc(100vh-64px)] bg-[#135486]">
                <div className="h-full overflow-x-auto overflow-y-hidden p-4">
                    <div className="flex min-w-max items-start gap-4">
                        {lists.map((list) => (
                            <ListColumn key={list.id} list={list} cards={cards[list.id]}
                                onDeleteList={handleDeleteList}
                                onAddCard={(listId) => {
                                    setSelectedListId(listId);

                                    setCardModalOpen(true);
                                }}
                                onDeleteCard={handleDeleteCard}
                                onOpenChecklist={(card) => {
                                    setSelectedCard(card);

                                    setChecklistModalOpen(true);
                                }}
                            />
                        )
                        )}

                        <Card hoverable onClick={() => setOpen(true)} className="min-w-75 cursor-pointer">
                            + Add Another List
                        </Card>
                    </div>
                </div>
            </div>

            <CreateListModal open={open} listName={listName} setListName={setListName} onCreate={handleCreateList}
                onClose={() => { setOpen(false); setListName(""); }} />

            <CreateCardModal open={cardModalOpen} cardName={cardName} setCardName={setCardName} onCreate={handleCreateCard}
                onClose={() => {
                    setCardModalOpen(false);

                    setCardName("");
                }}
            />

            <ChecklistModal open={checklistModalOpen}
                onClose={() =>
                    setChecklistModalOpen(false)
                }
                card={selectedCard}
            />
        </>
    );
}                             

