import { addAccount, updateAccount } from "@/services/ant-design-pro/api"
import { useIntl } from "@umijs/max"
import { Form, Input, message, Modal, Switch } from "antd"
import { useImperativeHandle, useState } from "react"

interface AccountModalProps {
    onRef: any
    onSuccess: () => void
}

interface Item {
    id: string
    name: string
    password: string
    nickname: string
    avatar: string
    active: boolean
}

const AccountModal: React.FC<AccountModalProps> = (props) => {
    const intl = useIntl()
    const [isLoading, setLoading] = useState(false)
    const [isOpen, setOpen] = useState(false)
    const [isAdd, setAdd] = useState(false)
    const [editPwd, setEditPwd] = useState(false)
    const [form] = Form.useForm()


    useImperativeHandle(props.onRef, () => {
        return {
            showAdd: showAdd,
            showEdit: showEdit,
            showEdit2: showEdit2,
            hide: hide,
        };
    });

    const showAdd = () => {
        setAdd(true)
        setEditPwd(true)
        form.setFieldsValue({ id: undefined, name: '', password: '', nickname: '', avatar: '', active: true })
        setOpen(true)
    }

    const showEdit = (item: Item) => {
        setAdd(false)
        setEditPwd(false)
        form.setFieldsValue({ id: undefined, name: '', password: '', nickname: '', avatar: '', active: true })
        form.setFieldsValue(item)
        setOpen(true)
    }

    const showEdit2 = (item: API.Account) => {
        showEdit({ id: item.id, name: item.name, nickname: item.nickname, password: '', avatar: item.avatar, active: item.active })
    }

    const hide = () => {
        setOpen(false)
    }

    const onSave = () => {
        setLoading(true)
        form.submit()
    }

    const onFinish = async (item: Item) => {
        try {
            console.log('表单验证成功:%o', item)
            let rsp;
            if (isAdd) {
                rsp = await addAccount(item)
            }
            else {
                rsp = await updateAccount(item)
            }
            if (rsp.code != 0) {
                message.error(intl.formatMessage({ id: 'request.error' }, { msg: rsp.msg }));
                return;
            }
            setOpen(false)
            if (props.onSuccess) {
                props.onSuccess()
            }
        }
        finally {
            setLoading(false)
        }
    }

    const onFinishFailed = (errorInfo: any) => {
        setLoading(false)
        console.error('表单验证失败:%o', errorInfo)
    }

    return (
        <Modal title={isAdd ? intl.formatMessage({ id: 'btn.add' }) : intl.formatMessage({ id: 'btn.edit' })}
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
                    label={intl.formatMessage({ id: 'table.password' })}
                    name="password"
                    rules={[{ required: editPwd, message: intl.formatMessage({ id: 'valid.empty' }) }, { max: 50, message: intl.formatMessage({ id: 'valid.max_length' }, { len: 50 }) }]}>

                    <Input.Password disabled={!editPwd} />
                </Form.Item>
                {
                    !isAdd && <Form.Item<Item>
                        label={intl.formatMessage({ id: 'edit_pwd' })}
                        valuePropName="checked">
                        <Switch size="small" onChange={(e) => { setEditPwd(e); form.setFieldValue('password', ''); }} checked={editPwd} />
                    </Form.Item>
                }

                <Form.Item<Item>
                    label={intl.formatMessage({ id: 'table.nickname' })}
                    name="nickname"
                    rules={[{ required: true, message: intl.formatMessage({ id: 'valid.empty' }) }, { max: 50, message: intl.formatMessage({ id: 'valid.max_length' }, { len: 50 }) }]}>
                    <Input />
                </Form.Item>

                <Form.Item<Item>
                    label={intl.formatMessage({ id: 'table.avatar' })}
                    name="avatar"
                    rules={[{ max: 500, message: intl.formatMessage({ id: 'valid.max_length' }, { len: 500 }) }]}>
                    <Input />
                </Form.Item>

                <Form.Item<Item>
                    label={intl.formatMessage({ id: 'table.state' })}
                    name='active'
                    valuePropName="checked">
                    <Switch />
                </Form.Item>

            </Form>

        </Modal>
    )
}


export default AccountModal