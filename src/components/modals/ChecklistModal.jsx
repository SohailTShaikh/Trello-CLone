import { Modal, Button, Input, Card, } from "antd";
import { useEffect, useState, } from "react";
import { getChecklists, createChecklist, deleteChecklist, } from "../../services/checklistService";
import { Checkbox, Progress, } from "antd";
import { createCheckItem, deleteCheckItem, updateCheckItemState, } from "../../services/checkItemService";
import { toast } from "react-toastify";

export default function ChecklistModal({ open, onClose, card }) {

    const [checklists, setChecklists] = useState([]);
    const [checklistName, setChecklistName] = useState("");
    const [itemNames, setItemNames] = useState({});

    const fetchChecklists = async () => {
        if (!card) return;

        try {
            const data = await getChecklists(card.id);

            setChecklists(data);
        } catch (error) {
            toast.error("Failed to load");
        }
    };

    useEffect(() => {
        if (open) {
            fetchChecklists();
        }
    }, [open, card]);

    const handleCreateChecklist =
        async () => {
            if (!checklistName.trim()) return;

            try {
                await createChecklist(
                    card.id,
                    checklistName
                );

                setChecklistName("");

                fetchChecklists();
            } catch (error) {
                toast.error("Failed to load");
            }
        };

    const handleDeleteChecklist =
        async (checklistId) => {
            try {
                await deleteChecklist(
                    checklistId
                );

                fetchChecklists();
            } catch (error) {
                toast.error("Failed to delete");
            }
        };

    const handleCreateCheckItem = async (checklistId) => {
        const itemName = itemNames[checklistId];

        if (!itemName?.trim()) return;

        try {
            await createCheckItem(checklistId, itemName);

            setItemNames((prev) => ({
                ...prev, [checklistId]: "",
            }));

            fetchChecklists();
        } catch (error) {
            toast.error("Failed to create");
        }
    };

    const handleDeleteCheckItem = async (
        checklistId,
        checkItemId
    ) => {
        try {
            await deleteCheckItem(
                checklistId,
                checkItemId
            );

            fetchChecklists();
        } catch (error) {
            toast.error("Failed to delete");
        }
    };

    const handleToggleCheckItem = async (checkItem) => {
        try {
            await updateCheckItemState(
                card.id,
                checkItem.id,
                checkItem.state === "complete"
                    ? "incomplete"
                    : "complete"
            );

            fetchChecklists();
        } catch (error) {
            toast.error("Failed to update");
        }
    };

    return (
        <Modal title={
            <div className="w-full min-w-0 pr-6 line-clamp-2">
                {card?.name}
            </div>
        } open={open} footer={null} width={800} onCancel={onClose} styles={{
            body: {
                maxHeight: "70vh",
                overflowY: "auto",
            },
        }}>
            <div className="space-y-4">
                <div className="flex gap-2">
                    <Input placeholder="Checklist Name" value={checklistName} onChange={(e) => setChecklistName(e.target.value)} />

                    <Button type="primary" onClick={handleCreateChecklist}>
                        Create Checklist
                    </Button>
                </div>

                {checklists.map((checklist) => (
                    <Card key={checklist.id} bodyStyle={{ padding: 16, overflow: "hidden" }}>
                        <div className="mb-4 flex items-start justify-between gap-2">
                            <h3 className="flex-1 min-w-0 wrap-break-word font-semibold">
                                {checklist.name}
                            </h3>

                            <Button size="small" onClick={() => handleDeleteChecklist(checklist.id)}>
                                Delete
                            </Button>
                        </div>

                        <Progress percent={checklist.checkItems.length ? Math.round(
                            (checklist.checkItems.filter((item) =>
                                item.state === "complete").length / checklist.checkItems.length) * 100) : 0} />

                        <div className="mt-4 space-y-2">
                            {checklist.checkItems.map(
                                (item) => (
                                    <div key={item.id} className="flex items-start justify-between gap-2">
                                        <div className="flex-1 min-w-0">
                                            <Checkbox
                                                checked={item.state === "complete"}
                                                onChange={() => handleToggleCheckItem(item)}
                                                style={{
                                                    alignItems: "flex-start", whiteSpace: "normal", maxWidth: "100%",
                                                }}
                                            >
                                                <span style={{ display: "inline", whiteSpace: "normal", overflowWrap: "anywhere", wordBreak: "break-word" }}
                                                    className={item.state === "complete" ? "line-through text-gray-400" : ""}
                                                >
                                                    {item.name}
                                                </span>
                                            </Checkbox>
                                        </div>

                                        <Button size="small" onClick={() => handleDeleteCheckItem(checklist.id, item.id)}>
                                            Delete
                                        </Button>
                                    </div>
                                )
                            )}
                        </div>

                        <div className="mt-4 flex gap-2 w-full min-w-0 overflow-hidden">
                            <Input
                                className="flex-1 min-w-0"
                                placeholder="Add Item"
                                value={itemNames[checklist.id] || ""}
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
                )
                )}
            </div>
        </Modal>
    );
}

