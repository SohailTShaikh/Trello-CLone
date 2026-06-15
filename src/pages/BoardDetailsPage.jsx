
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card, Modal, Input, Button } from "antd";

import {
    getLists,
    createList,
    deleteList,
} from "../services/listService";

function BoardDetailsPage() {
    const { boardId } = useParams();

    const [lists, setLists] = useState([]);
    const [open, setOpen] = useState(false);
    const [listName, setListName] = useState("");

    const fetchLists = async () => {
        try {
            const data = await getLists(boardId);
            setLists(data);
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

    return (
        <>
            <div className="h-[calc(100vh-64px)] bg-[#1d2125]">
                <div className="h-full overflow-auto p-4">
                    <div className="flex gap-4 min-w-max">
                        {lists.map((list) => (
                            <Card
                                key={list.id}
                                className="min-w-[300px] bg-gray-100"
                                title={list.name}
                                extra={
                                    <Button
                                        danger
                                        size="small"
                                        onClick={() =>
                                            handleDeleteList(list.id)
                                        }
                                    >
                                        Delete
                                    </Button>
                                }
                            >
                                No Cards Yet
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
                onCancel={() => setOpen(false)}
            >
                <Input
                    placeholder="List Name"
                    value={listName}
                    onChange={(e) =>
                        setListName(e.target.value)
                    }
                />
            </Modal>
        </>
    );
}

export default BoardDetailsPage;