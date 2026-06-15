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
                            setChecklistName(
                                e.target.value
                            )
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
                        <Card
                            key={checklist.id}
                        >
                            <div className="flex items-center justify-between">
                                <h3 className="font-semibold">
                                    {
                                        checklist.name
                                    }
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
                        </Card>
                    )
                )}
            </div>
        </Modal>
    );
}

export default ChecklistModal;