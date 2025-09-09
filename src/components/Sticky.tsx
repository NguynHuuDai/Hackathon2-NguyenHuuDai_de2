import React, { useState } from "react";
import {
  Input,
  Button,
  List,
  Card,
  Space,
  Typography,
  message,
  Popconfirm,
} from "antd";
import {
  SaveOutlined,
  EditOutlined,
  DeleteOutlined,
  CheckOutlined,
  CloseOutlined,
} from "@ant-design/icons";
import "../App.css";

const { TextArea } = Input;

const StickNote: React.FC = () => {
  const [notes, setNotes] = useState<string[]>([
    "Đi chợ mua rau",
    "Làm bài tập React",
    "Xem lại Ant Design",
  ]);
  const [newNote, setNewNote] = useState<string>("");
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const [messageApi, contextHolder] = message.useMessage();

  const handleAddNote = () => {
    if (!newNote.trim()) {
      messageApi.error("Nội dung ghi chú không được bỏ trống");
      return;
    }
    setNotes([...notes, newNote.trim()]);
    setNewNote("");
    messageApi.success("Đã thêm ghi chú!");
  };

  const handleDelete = (index: number) => {
    const updatedNotes = notes.filter((_, i) => i !== index);
    setNotes(updatedNotes);
    messageApi.success("Đã xóa ghi chú!");
  };

  const handleEdit = (index: number) => {
    setNewNote(notes[index]);
    setEditIndex(index);
  };

  const handleUpdateNote = () => {
    if (!newNote.trim()) {
      messageApi.error("Nội dung ghi chú không được bỏ trống");
      return;
    }
    if (editIndex !== null) {
      const updatedNotes = [...notes];
      updatedNotes[editIndex] = newNote.trim();
      setNotes(updatedNotes);
      setNewNote("");
      setEditIndex(null);
      messageApi.success("Đã cập nhật ghi chú!");
    }
  };

  const handleCancelEdit = () => {
    setNewNote("");
    setEditIndex(null);
  };

  return (
    <div className="app-root">
      {contextHolder}

      <Card title="STICKY NOTE" bordered={false} className="sticky-card">
        <Space direction="vertical" style={{ width: "100%" }}>
          <TextArea
            placeholder="Nhập ghi chú..."
            rows={3}
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
          />

          {editIndex !== null ? (
            <Space>
              <Button
                type="primary"
                icon={<CheckOutlined />}
                onClick={handleUpdateNote}
              >
                Cập nhật
              </Button>
              <Button
                icon={<CloseOutlined />}
                danger
                onClick={handleCancelEdit}
              >
                Hủy
              </Button>
            </Space>
          ) : (
            <Button
              type="primary"
              icon={<SaveOutlined />}
              onClick={handleAddNote}
            >
              Lưu
            </Button>
          )}
        </Space>

        <List
          className="note-list"
          dataSource={notes}
          renderItem={(note, index) => (
            <List.Item
              className="note-item"
              actions={[
                <Button
                  type="link"
                  icon={<EditOutlined />}
                  key="edit"
                  onClick={() => handleEdit(index)}
                />,
                <Popconfirm
                  title="Xóa ghi chú"
                  description="Bạn có chắc muốn xóa ghi chú này?"
                  okText="Xóa"
                  cancelText="Hủy"
                  onConfirm={() => handleDelete(index)}
                >
                  <Button
                    type="link"
                    danger
                    icon={<DeleteOutlined />}
                    key="delete"
                  />
                </Popconfirm>,
              ]}
            >
              <Typography.Text className="note-text">{note}</Typography.Text>
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
};

export default StickNote;
