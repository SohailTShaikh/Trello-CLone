
import { Modal } from "antd";

function ChecklistModal({
    open,
    onClose,
    card,
}) {
    return (
        <Modal
            title={card?.name}
            open={open}
            footer={null}
            onCancel={onClose}
        >
            Checklist content here
        </Modal>
    );
}

export default ChecklistModal;