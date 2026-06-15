
import { Modal, Input } from "antd";

function CreateCardModal({
    open,
    cardName,
    setCardName,
    onCreate,
    onClose,
}) {
    return (
        <Modal
            title="Create Card"
            open={open}
            onOk={onCreate}
            onCancel={onClose}
        >
            <Input
                placeholder="Card Name"
                value={cardName}
                onChange={(e) =>
                    setCardName(
                        e.target.value
                    )
                }
            />
        </Modal>
    );
}

export default CreateCardModal;