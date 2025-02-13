import { getAccountRoles, listCombinedModules, setAccountRoles } from "@/services/ant-design-pro/api"
import { Access, FormattedMessage, useAccess, useIntl } from "@umijs/max"
import { Button, Row, Space, Table, TableProps, Tag } from "antd"
import { useEffect, useState } from "react"
import SelectRoleModal from "../Permission/SelectRoleModal"


interface AccountRoleProps {
    account?: API.Account
}

const AccountRole: React.FC<AccountRoleProps> = (props) => {
    const intl = useIntl()
    const access = useAccess()
    const [roles, setRoles] = useState<API.Role[]>()
    const [isOpen, setOpen] = useState(false)
    const [isLoading, setLoading] = useState(false)
    const [initSelectedRowKeys, setInitSelectedRowKeys] = useState<string[]>([])

    useEffect(() => {

        refresh()

    }, [props.account])


    const refresh = async () => {
        if(!props.account){
            return;
        }
        setLoading(true)
        try {
            var r = await getAccountRoles({ acc_id: props.account.id })
            if (r.code == 0) {
                setRoles(r.data?.items)
                setInitSelectedRowKeys(r.data?.items ? r.data.items.map(a => a.id) : [])
                initSelectedRowKeys
            }
        }
        finally {
            setLoading(false)
        }
    }



    const columns: TableProps<API.Role>['columns'] = [
        {
            title: intl.formatMessage({ id: 'table.id' }),
            dataIndex: 'id',
            key: 'name',
        },
        {
            title: intl.formatMessage({ id: 'table.name' }),
            dataIndex: 'name',
            key: 'name',
        },
    ];

    const onShowAuthorize = () => {
        setOpen(true)
    }

    const onOk = async (keys: string[]) => {
        console.log('Set roles', keys)
        if(!props.account){
            return;
        }
        var r = await setAccountRoles({ acc_id: props.account.id, role_ids: keys })
        if (r.code === 0) {
            await refresh();
            setOpen(false)
        }
    }

    return (
        <>
            <Space direction="horizontal">
                <Button color="default" variant="solid" onClick={refresh}><FormattedMessage id='btn.refresh' /></Button>
                <Access accessible={access.canAccountAction('edit')}>
                    <Button color="danger" variant="solid" onClick={onShowAuthorize}><FormattedMessage id='btn.authorize' /></Button>
                </Access>
            </Space>
            <Table rowKey={a => a.id} expandable={{ defaultExpandAllRows: true }} loading={isLoading} pagination={false} columns={columns} dataSource={roles} />
            <SelectRoleModal isOpen={isOpen} initSelectedRowKeys={initSelectedRowKeys} onOk={onOk} onCancel={() => setOpen(false)} />
        </>
    )
}


export default AccountRole