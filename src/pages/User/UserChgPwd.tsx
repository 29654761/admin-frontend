import { changePwd } from "@/services/ant-design-pro/api"
import { history, useIntl, useModel } from "@umijs/max"
import { Button, Col, Flex, Form, Input, message, Row } from "antd"
import { useState } from "react"


interface Item {
    old_pwd: string
    new_pwd: string
    new_pwd2: string
}

const UserChgPwd: React.FC = () => {

    const [isLoading, setLoading] = useState(false)
    const { initialState, setInitialState } = useModel('@@initialState');
    const intl = useIntl()


    const onFinish = async (item: Item) => {
        console.log('表单验证成功:%o', item)

        setLoading(true)

        const rsp = await changePwd(item)
        setLoading(false)
        if (rsp.code != 0) {
            message.error(intl.formatMessage({ id: 'request.error' }, { msg: rsp.msg }));
            return;
        }

        await setInitialState((s) => ({
            ...s,
            first_change_pwd: true,
        }))

        message.success(intl.formatMessage({ id: 'tips.save_ok' }))
        
        setTimeout(()=>{
            history.push('/')
        },1000)
        
    }

    const onFinishFailed = (errorInfo: any) => {
        setLoading(false)
        console.error('表单验证失败:%o', errorInfo)
    }

    return (
        <Form labelCol={{ span: 8 }} style={{ maxWidth: 500 }} onFinish={onFinish} onFinishFailed={onFinishFailed} >
            <Form.Item<Item>
                label={intl.formatMessage({ id: 'chgpwd.old' })}
                name="old_pwd"
                rules={[
                    { required: true, message: intl.formatMessage({ id: 'valid.empty' }) },
                    { max: 50, message: intl.formatMessage({ id: 'valid.max_length' }, { len: 50 }) }]}>
                <Input.Password />
            </Form.Item>

            <Form.Item<Item>
                label={intl.formatMessage({ id: 'chgpwd.new' })}
                name="new_pwd"
                dependencies={['new_pwd2']}
                rules={[
                    { required: true, message: intl.formatMessage({ id: 'valid.empty' }) },
                    { max: 50, message: intl.formatMessage({ id: 'valid.max_length' }, { len: 50 }) },
                    { min: 6, message: intl.formatMessage({ id: 'valid.min_length' }, { len: 6 }) }
                    ]}>
                <Input.Password />
            </Form.Item>

            <Form.Item<Item>
                label={intl.formatMessage({ id: 'chgpwd.new2' })}
                name="new_pwd2"
                dependencies={['new_pwd']}
                rules={[{ required: true, message: intl.formatMessage({ id: 'valid.empty' }) },
                ({ getFieldValue }) => ({
                    validator(_, value) {
                        if (!value || getFieldValue('new_pwd') === value) {
                            return Promise.resolve();
                        }
                        return Promise.reject(new Error(intl.formatMessage({ id: 'chgpwd.unmatched' })));
                    },
                }),
                { max: 50, message: intl.formatMessage({ id: 'valid.max_length' }, { len: 50 }) },
                { min: 6, message: intl.formatMessage({ id: 'valid.min_length' }, { len: 6 }) }]}>
                <Input.Password />
            </Form.Item>

            <Form.Item>
                <Button style={{
                    float: 'right',
                }} type="primary" htmlType="submit" loading={isLoading}>{intl.formatMessage({ id: 'btn.save' })}</Button>
            </Form.Item>
        </Form>

    )
}

export default UserChgPwd
