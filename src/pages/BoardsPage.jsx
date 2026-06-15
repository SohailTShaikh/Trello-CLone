import { useEffect, useState } from "react";
import { Card, Modal, Input, Row, Col } from "antd";
import { getBoards, createBoard } from "../services/boardService";
import { useNavigate } from "react-router-dom";

export default function BoardsPage() {
  const [boards, setBoards] = useState([]);
  const [open, setOpen] = useState(false);
  const [boardName, setBoardName] = useState("");
  const navigate = useNavigate();

  const fetchBoards = async () => {
    try {
      const data = await getBoards();
      setBoards(data);
    } catch (error) {
      console.error("Error fetching boards:", error);
    }
  };

  useEffect(() => {
    fetchBoards();
  }, []);

  const handleCreateBoard = async () => {
    if (!boardName.trim()) return;

    try {
      await createBoard(boardName);

      setOpen(false);
      setBoardName("");

      fetchBoards();
    } catch (error) {
      console.error("Error creating board:", error);
    }
  };

  return (
    <>
      <div className="min-h-[calc(100vh-64px)] w-full bg-[#1d2125] px-6 py-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-8 text-3xl font-bold text-white">
            Your Boards
          </h1>

          <Row gutter={[16, 16]}>
            {boards.map((board) => (
              <Col xs={24} sm={12} md={8} lg={6} key={board.id}>
                <Card hoverable onClick={() => navigate(`/boards/${board.id}`)} className="h-[120px] overflow-hidden rounded-xl border-0">
                  <div className="flex h-full items-end bg-gradient-to-r from-blue-600 to-cyan-500 p-4">
                    <h3 className="text-lg font-semibold text-white">
                      {board.name}
                    </h3>
                  </div>
                </Card>
              </Col>
            ))}

            <Col xs={24} sm={12} md={8} lg={6}>
              <Card hoverable onClick={() => setOpen(true)} className="h-[120px] cursor-pointer rounded-xl">
                <div className="flex h-full items-center justify-center text-lg font-medium text-gray-600">
                  + Create New Board
                </div>
              </Card>
            </Col>
          </Row>
        </div>
      </div>

      <Modal
        title="Create Board"
        open={open}
        onOk={handleCreateBoard}
        onCancel={() => {
          setOpen(false);
          setBoardName("");
        }}
        okText="Create"
      >
        <Input
          placeholder="Enter board name"
          value={boardName}
          onChange={(e) => setBoardName(e.target.value)}
        />
      </Modal>
    </>
  );
}
