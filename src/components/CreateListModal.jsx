
import { Modal, Input } from "antd";

function CreateListModal({
    open,
    listName,
    setListName,
    onCreate,
    onClose,
}) {
    return (
        <Modal
            title="Create List"
            open={open}
            onOk={onCreate}
            onCancel={onClose}
        >
            <Input
                placeholder="List Name"
                value={listName}
                onChange={(e) =>
                    setListName(
                        e.target.value
                    )
                }
            />
        </Modal>
    );
}

export default CreateListModal;