import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Form,
  Input,
  Button,
  Modal,
  message,
  Popconfirm,
  Upload,
  Select,
} from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { HideLoading, ReloadData, ShowLoading } from "../../redux/rootSlice";
import axios from "axios";
import {
  DEFAULT_PROJECT_CATEGORY,
  projectCategories,
} from "../../resources/projectCategories";
import {
  getProjectImageBackground,
  getProjectImageUrl,
} from "../../resources/projectMedia";

function AdminProjects() {
  const dispatch = useDispatch();
  const { portfolioData } = useSelector((state) => state.root);
  const { project = [] } = portfolioData;

  const [showAddEditModal, setShowAddEditModal] = useState(false);
  const [selectedItemForEdit, setSelectedItemForEdit] = useState(null);
  const [fileList, setFileList] = useState([]);
  const [form] = Form.useForm();

  // ✅ Populate form + image on Edit
  useEffect(() => {
    if (selectedItemForEdit) {
      form.setFieldsValue({
        title: selectedItemForEdit.title,
        description: selectedItemForEdit.description,
        link: selectedItemForEdit.link,
        technologies: selectedItemForEdit.technologies?.join(", "),
        category: selectedItemForEdit.category || DEFAULT_PROJECT_CATEGORY,
        imageBackground: selectedItemForEdit.imageBackground || "auto",
        imageUrl: /^https?:\/\//i.test(selectedItemForEdit.image || "")
          ? selectedItemForEdit.image
          : "",
      });

      setFileList(
        selectedItemForEdit.image
          ? [
              {
                uid: "-1",
                name: selectedItemForEdit.image,
                status: "done",
                url: getProjectImageUrl(selectedItemForEdit.image),
              },
            ]
          : [],
      );
    } else {
      form.resetFields();
      form.setFieldsValue({
        category: DEFAULT_PROJECT_CATEGORY,
        imageBackground: "auto",
      });
      setFileList([]);
    }
  }, [selectedItemForEdit, form]);

  const onFinish = async (values) => {
    try {
      dispatch(ShowLoading());

      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("description", values.description);
      formData.append("link", values.link || "");
      formData.append(
        "category",
        values.category || DEFAULT_PROJECT_CATEGORY,
      );
      formData.append("imageBackground", values.imageBackground || "auto");
      formData.append(
        "technologies",
        JSON.stringify(
          values.technologies
            ? values.technologies
                .split(",")
                .map((technology) => technology.trim())
                .filter(Boolean)
            : [],
        ),
      );
      if (values.imageUrl) {
        formData.append("imageUrl", values.imageUrl);
      }

      if (fileList[0]?.originFileObj) {
        formData.append("image", fileList[0].originFileObj);
      }

      if (selectedItemForEdit) {
        formData.append("_id", selectedItemForEdit._id);
      }

      const response = selectedItemForEdit
        ? await axios.post("/api/portfolio/update-project", formData)
        : await axios.post("/api/portfolio/add-project", formData);

      dispatch(HideLoading());

      if (response.data.success) {
        message.success(response.data.message);
        setShowAddEditModal(false);
        setSelectedItemForEdit(null);
        dispatch(ReloadData(true));
      } else {
        message.error(response.data.message);
      }
    } catch (error) {
      dispatch(HideLoading());
      message.error("Something went wrong");
    }
  };

  const onDelete = async (item) => {
    try {
      dispatch(ShowLoading());

      const response = await axios.post("/api/portfolio/delete-project", {
        _id: item._id,
      });

      dispatch(HideLoading());

      if (response.data.success) {
        message.success(response.data.message);

        dispatch(ReloadData(true));
      }
    } catch {
      dispatch(HideLoading());
      message.error("Something went wrong");
    }
  };

  return (
    <div>
      {/* Add Project */}
      <div className="flex justify-end">
        <Button
          type="primary"
          onClick={() => {
            setSelectedItemForEdit(null);
            setShowAddEditModal(true);
          }}
        >
          Add Project
        </Button>
      </div>

      {/* Projects */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 my-5">
        {project.map((item) => (
          <div
            key={item._id}
            className="relative bg-white rounded-xl border shadow-sm p-6
              hover:shadow-lg hover:-translate-y-1 transition"
          >
            <div className="absolute top-3 right-3 flex gap-2">
              <Popconfirm
                title="Delete Project?"
                description="Are you sure you want to delete this project?"
                okText="Yes"
                cancelText="No"
                onConfirm={() => onDelete(item)}
              >
                <button className="text-xs px-3 py-1 rounded-full bg-red-100 text-red-600 hover:bg-red-500 hover:text-white">
                  Delete
                </button>
              </Popconfirm>

              <button
                className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-500 hover:text-white"
                onClick={() => {
                  setSelectedItemForEdit(item);
                  setShowAddEditModal(true);
                }}
              >
                Edit
              </button>
            </div>

            <p className="font-semibold mb-3 pt-4">{item.title}</p>
            <p className="mb-3 inline-flex w-fit rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-800">
              {item.category || DEFAULT_PROJECT_CATEGORY}
            </p>
            <div className="mb-3 flex flex-wrap gap-2">
              {item.technologies?.filter((technology) => technology.trim())
                .length ? (
                item.technologies
                  .filter((technology) => technology.trim())
                  .map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full bg-blue-50 px-2.5 py-1 text-xs text-blue-700"
                    >
                      {technology}
                    </span>
                  ))
              ) : (
                <span className="text-xs font-medium text-red-600">
                  Technology stack missing
                </span>
              )}
            </div>
            <div
              className={`flex h-40 items-center justify-center overflow-hidden rounded ${getProjectImageBackground(
                item.image,
                item.imageBackground,
              )}`}
            >
              <img
                src={
                  getProjectImageUrl(item.image)
                    ? getProjectImageUrl(item.image)
                    : "https://placehold.co/600x400?text=No+Image"
                }
                alt={item.title}
                className="h-full w-full object-contain p-2"
              />
            </div>
            <p className="text-sm mt-3">{item.description}</p>
          </div>
        ))}
      </div>

      {/* Modal */}
      <Modal
        open={showAddEditModal}
        title={selectedItemForEdit ? "Edit Project" : "Add Project"}
        footer={null}
        onCancel={() => {
          setShowAddEditModal(false);
          setSelectedItemForEdit(null);
        }}
      >
        <Form layout="vertical" form={form} onFinish={onFinish}>
          <Form.Item
            name="title"
            label="Project Title"
            rules={[{ required: true }]}
          >
            <Input placeholder="Project Title" />
          </Form.Item>

          <Form.Item
            name="category"
            label="Project Category"
            rules={[{ required: true, message: "Please choose a category" }]}
          >
            <Select
              options={projectCategories.map((category) => ({
                value: category,
                label: category,
              }))}
            />
          </Form.Item>

          {/* ✅ Upload Image */}
          <Form.Item label="Project Image">
            <Upload
              listType="picture"
              maxCount={1}
              beforeUpload={() => false}
              fileList={fileList}
              onChange={({ fileList }) => setFileList(fileList)}
            >
              <Button icon={<UploadOutlined />}>Upload Image</Button>
            </Upload>
          </Form.Item>

          <Form.Item
            name="imageUrl"
            label="Official Project Image URL"
            extra="Optional: use an image URL published by the project website. Uploaded images take priority."
          >
            <Input placeholder="https://project-site.com/path/to/image.jpg" />
          </Form.Item>

          <Form.Item
            name="imageBackground"
            label="Image Background"
            extra="Auto detects known light logos; choose a background manually if needed."
          >
            <Select
              options={[
                { value: "auto", label: "Auto" },
                { value: "dark", label: "Dark" },
                { value: "light", label: "Light" },
              ]}
            />
          </Form.Item>

          <Form.Item
            name="description"
            label="Description"
            rules={[{ required: true }]}
          >
            <Input.TextArea rows={3} />
          </Form.Item>

          <Form.Item name="link" label="Project Link">
            <Input />
          </Form.Item>

          <Form.Item
            name="technologies"
            label="Technologies (comma separated)"
            rules={[
              {
                required: true,
                message: "Please enter the project technologies",
              },
              {
                validator: (_, value) =>
                  value?.split(",").some((technology) => technology.trim())
                    ? Promise.resolve()
                    : Promise.reject(
                        new Error("Enter at least one technology"),
                      ),
              },
            ]}
            extra="Enter every technology used, separated by commas (for example: WordPress, PHP, MySQL)."
          >
            <Input placeholder="WordPress, PHP, MySQL" />
          </Form.Item>

          <div className="flex justify-end gap-3">
            <Button onClick={() => setShowAddEditModal(false)}>Cancel</Button>
            <Button type="primary" htmlType="submit">
              {selectedItemForEdit ? "Update" : "Add"}
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
}

export default AdminProjects;
