import { addSystemOption, updateSystemOption } from "@/services/ant-design-pro/api"
import { useIntl } from "@umijs/max"
import { Form, Input, message, Modal, Space, Switch } from "antd"
import TextArea from "antd/es/input/TextArea"
import { useImperativeHandle, useState, forwardRef } from "react"

interface SystemOptionModalProps {
    onRef: any
    onSuccess: () => void
}

type Item=API.SystemOption

const SystemOptionModal: React.FC<SystemOptionModalProps> = (props) => {
    const intl = useIntl()
    const [isLoading, setLoading] = useState(false)
    const [isOpen, setOpen] = useState(false)
    const [isAdd, setAdd] = useState(false)
    const [form] = Form.useForm()


    useImperativeHandle(props.onRef, () => {
        return {
            showAdd: showAdd,
            showEdit: showEdit,
            hide: hide,
        };
    });

    const showAdd = () => {
        setAdd(true)
        form.setFieldsValue({ name: '', value: '',desc:'' })
        setOpen(true)
    }

    const showEdit = (item: Item) => {
        setAdd(false)
        form.setFieldsValue({ name: '', value: '',desc:'' })
        form.setFieldsValue(item)
        setOpen(true)
    }


    const hide = () => {
        setOpen(false)
    }

    const onSave = () => {
        setLoading(true)
        form.submit()
    }

    const onFinish = async (item: Item) => {
        console.log('表单验证成功:%o', item)
        let rsp;
        if (isAdd) {
            rsp = await addSystemOption(item)
        }
        else {
            rsp = await updateSystemOption(item)
        }
        setLoading(false)
        if (rsp.code != 0) {
            message.error(intl.formatMessage({ id: 'request.error' }, { msg: rsp.msg }));
            return;
        }
        setOpen(false)
        if (props.onSuccess) {
            props.onSuccess()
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
                    label={intl.formatMessage({ id: 'table.name' })}
                    name="name"
                    rules={[{ required: true, message: intl.formatMessage({ id: 'valid.empty' }) }, { max: 100, message: intl.formatMessage({ id: 'valid.max_length' }, { len: 100 }) }]}>
                    <Input disabled={!isAdd}/>
                </Form.Item>
                <Form.Item<Item>
                    label={intl.formatMessage({ id: 'table.value' })}
                    name="value"
                    rules={[{ required: true, message: intl.formatMessage({ id: 'valid.empty' }) }, { max: 1000, message: intl.formatMessage({ id: 'valid.max_length' }, { len: 1000 }) }]}>
                    <Input />
                </Form.Item>

                <Form.Item<Item>
                    label={intl.formatMessage({ id: 'table.desc' })}
                    name="desc"
                    rules={[{ max: 1000, message: intl.formatMessage({ id: 'valid.max_length' }, { len: 1000 }) }]}>

                    <TextArea />
                </Form.Item>
               

            </Form>


        </Modal>
    )
}


export default SystemOptionModal