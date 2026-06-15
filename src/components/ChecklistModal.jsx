import {
    Modal,
    Button,
    Input,
    Card,
} from "antd";
import {
    useEffect,
    useState,
} from "react";

import {
    getChecklists,
    createChecklist,
    deleteChecklist,
} from "../services/checklistService";

import {
    Checkbox,
    Progress,
} from "antd";

import {
    createCheckItem,
    deleteCheckItem,
    updateCheckItemState,
} from "../services/checkItemService";

function ChecklistModal({
    open,
    onClose,
    card,
}) {
    const [checklists, setChecklists] = useState(
        []
    );

    const [checklistName, setChecklistName] =
        useState("");

    const [itemNames, setItemNames] = useState({});

    const fetchChecklists = async () => {
        if (!card) return;

        try {
            const data =
                await getChecklists(card.id);

            setChecklists(data);
        } catch (error) {
            console.log(error);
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
                console.log(error);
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
                console.log(error);
            }
        };

    const handleCreateCheckItem = async (
        checklistId
    ) => {
        const itemName =
            itemNames[checklistId];

        if (!itemName?.trim()) return;

        try {
            await createCheckItem(
                checklistId,
                itemName
            );

            setItemNames((prev) => ({
                ...prev,
                [checklistId]: "",
            }));

            fetchChecklists();
        } catch (error) {
            console.log(error);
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
            console.log(error);
        }
    };

    const handleToggleCheckItem = async (
        checkItem
    ) => {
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
            console.log(error);
        }
    };

    return (
        <Modal
            title={card?.name}
            open={open}
            footer={null}
            width={800}
            onCancel={onClose}
        >
            <div className="space-y-4">
                <div className="flex gap-2">
                    <Input
                        placeholder="Checklist Name"
                        value={checklistName}
                        onChange={(e) =>
                            setChecklistName(e.target.value)
                        }
                    />

                    <Button
                        type="primary"
                        onClick={
                            handleCreateChecklist
                        }
                    >
                        Create Checklist
                    </Button>
                </div>

                {checklists.map(
                    (checklist) => (
                        <Card key={checklist.id}>
                            <div className="mb-4 flex items-center justify-between">
                                <h3 className="font-semibold">
                                    {checklist.name}
                                </h3>

                                <Button
                                    danger
                                    size="small"
                                    onClick={() =>
                                        handleDeleteChecklist(
                                            checklist.id
                                        )
                                    }
                                >
                                    Delete
                                </Button>
                            </div>

                            <Progress
                                percent={
                                    checklist.checkItems.length
                                        ? Math.round(
                                            (checklist.checkItems.filter(
                                                (item) =>
                                                    item.state ===
                                                    "complete"
                                            ).length /
                                                checklist.checkItems.length) *
                                            100
                                        )
                                        : 0
                                }
                            />

                            <div className="mt-4 space-y-2">
                                {checklist.checkItems.map(
                                    (item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-center justify-between"
                                        >
                                            <Checkbox
                                                checked={
                                                    item.state ===
                                                    "complete"
                                                }
                                                onChange={() =>
                                                    handleToggleCheckItem(item)
                                                }
                                            >
                                                {item.name}
                                            </Checkbox>

                                            <Button
                                                danger
                                                size="small"
                                                onClick={() =>
                                                    handleDeleteCheckItem(
                                                        checklist.id,
                                                        item.id
                                                    )
                                                }
                                            >
                                                Delete
                                            </Button>
                                        </div>
                                    )
                                )}
                            </div>

                            <div className="mt-4 flex gap-2">
                                <Input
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
                                    onClick={() =>
                                        handleCreateCheckItem(
                                            checklist.id
                                        )
                                    }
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

export default ChecklistModal;