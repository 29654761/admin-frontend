import { addRole, updateRole } from "@/services/ant-design-pro/api"
import { useIntl } from "@umijs/max"
import { Form, Input, message, Modal, Switch } from "antd"
import { useImperativeHandle, useState } from "react"


type Item = API.Role

interface RoleModalProps {
    onRef: any
    onSuccess: () => void
}

const RoleModal: React.FC<RoleModalProps> = (props) => {
    const intl = useIntl()
    const [isOpen, setOpen] = useState(false)
    const [isLoading, setLoading] = useState(false)
    const [form] = Form.useForm()
    const [isAdd, setAdd] = useState(false)

    const onSave = () => {
        setLoading(true)
        form.submit()
    }

    useImperativeHandle(props.onRef, () => {
        return {
            showAdd: showAdd,
            showEdit: showEdit,
            hide: hide,
        };
    });

    const showAdd = () => {
        form.setFieldsValue({ name: '', visible: true })
        setAdd(true)
        setOpen(true)
    }

    const showEdit = (item: Item) => {
        form.setFieldsValue(item)
        setAdd(false)
        setOpen(true)
    }

    const hide = () => {
        setOpen(false)
    }

    const onFinish = async (item: Item) => {
        console.log('表单验证成功:%o', item)
        let rsp;
        try {
            if (isAdd) {
                rsp = await addRole(item)
            }
            else {
                rsp = await updateRole(item)
            }
        }
        finally {
            setLoading(false)
        }
        if (rsp.code === 0) {
            setOpen(false)
            if (props.onSuccess) {
                props.onSuccess()
            }
        }

    }

    const onFinishFailed = (errorInfo: any) => {
        setLoading(false)
        console.error('表单验证失败:%o', errorInfo)
    }

    return (<Modal title={isAdd ? intl.formatMessage({ id: 'btn.add' }) : intl.formatMessage({ id: 'btn.edit' })}
        okText={intl.formatMessage({ id: 'btn.save' })}
        cancelText={intl.formatMessage({ id: 'btn.cancel' })}
        confirmLoading={isLoading}
        open={isOpen} onOk={onSave} onCancel={() => setOpen(false)}>

        <Form form={form}
            labelCol={{ span: 4 }}
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}>

            <Form.Item<Item>
                label={intl.formatMessage({ id: 'table.id' })}
                hidden={true}
                name="id">
                <Input />
            </Form.Item>
            <Form.Item<Item>
                label={intl.formatMessage({ id: 'table.name' })}
                name="name"
                rules={[{ required: true, message: intl.formatMessage({ id: 'valid.empty' }) }, { max: 50, message: intl.formatMessage({ id: 'valid.max_length' }, { len: 50 }) }]}>
                <Input />
            </Form.Item>
            <Form.Item<Item>
                label={intl.formatMessage({ id: 'table.state' })}
                name='visible'
                valuePropName="checked">
                <Switch />
            </Form.Item>
        </Form>

    </Modal>)
}

export default RoleModal
