import { useEffect, useState } from 'react'
import { Card, Modal, Input, Row, Col } from 'antd'
import { useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { toast } from 'react-toastify'
import { useDispatch, useSelector } from 'react-redux'

import { fetchBoards, addBoard } from '../features/boards/boardThunk'

export default function BoardsPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const { boards, loading } = useSelector((state) => state.boards)

  const [open, setOpen] = useState(false)
  const [boardName, setBoardName] = useState('')

  useEffect(() => {
    dispatch(fetchBoards())
  }, [dispatch])

  const handleCreateBoard = async () => {
    if (!boardName.trim()) return

    try {
      await dispatch(addBoard(boardName)).unwrap()

      toast.success('Board created')

      setOpen(false)
      setBoardName('')
    } catch (error) {
      toast.error(error)
    }
  }

  return (
    <>
      <Helmet>
        <title>Boards | Trello</title>
      </Helmet>

      <div className="min-h-[calc(100vh-64px)] w-full bg-[#135486] px-6 py-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-8 text-3xl font-bold text-white">Your Boards</h1>

          <Row gutter={[16, 16]}>
            {boards.map((board) => (
              <Col key={board.id} xs={24} sm={12} md={8} lg={6}>
                <Card
                  hoverable
                  onClick={() => navigate(`/boards/${board.id}`)}
                  className="h-30 overflow-hidden rounded-xl border-0"
                >
                  <div className="flex h-full items-end bg-linear-to-r from-blue-600 to-cyan-500 p-4">
                    <h3 className="text-lg font-semibold text-white">
                      {board.name}
                    </h3>
                  </div>
                </Card>
              </Col>
            ))}

            <Col xs={24} sm={12} md={8} lg={6}>
              <Card
                hoverable
                onClick={() => setOpen(true)}
                className="h-30 cursor-pointer rounded-xl"
              >
                <div className="flex h-full items-center justify-center text-lg font-medium text-gray-600">
                  + Create New Board
                </div>
              </Card>
            </Col>
          </Row>

          {loading && (
            <div className="mt-4 text-center text-white">Loading...</div>
          )}
        </div>
      </div>

      <Modal
        title="Create Board"
        open={open}
        onOk={handleCreateBoard}
        okText="Create"
        onCancel={() => {
          setOpen(false)
          setBoardName('')
        }}
      >
        <Input
          placeholder="Enter board name"
          value={boardName}
          onChange={(e) => setBoardName(e.target.value)}
        />
      </Modal>
    </>
  )
}
