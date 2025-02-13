import { listAccountModules, setAccountModules } from "@/services/ant-design-pro/api"
import { nanoid } from "@ant-design/pro-components"
import { Access, FormattedMessage, useAccess, useIntl } from "@umijs/max"
import { Button, Row, Space, Table, TableProps, Tag } from "antd"
import { useEffect, useState } from "react"
import SelectModuleModal from "../Permission/SelectModuleModal"


interface AccountModuleProps {
    account?: API.Account
}

const AccountModule: React.FC<AccountModuleProps> = (props) => {
    const intl = useIntl()
    const access = useAccess()
    const [modules, setModules] = useState<API.Module[]>()
    const [isOpen, setOpen] = useState(false)
    const [accModules, setAccModules] = useState<API.ModuleItem[]>([])
    const [isLoading, setLoading] = useState(false)
    useEffect(() => {
        refresh()

    }, [props.account])



    const refresh = async () => {
        if(!props.account){
            return;
        }
        setLoading(true)
        try {
            var r = await listAccountModules({ acc_id: props.account.id })
            if (r.code == 0) {
                setModules(r.data?.modules)
                let items: API.ModuleItem[] = enumModule(r.data?.modules)
                setAccModules(items)
            }
        }
        finally {
            setLoading(false)
        }
    }

    const enumModule = (mods?: API.Module[]) => {
        if (!mods) {
            return []
        }
        let items: API.ModuleItem[] = []
        mods.forEach(a => {
            let item: API.ModuleItem = {
                mod_id: a.id,
                actions: a.actions
            }
            items.push(item)
            items = items.concat(enumModule(a.children))
        })

        return items
    }


    const columns: TableProps<API.Module>['columns'] = [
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
        {
            title: intl.formatMessage({ id: 'table.actions' }),
            key: 'actions',
            dataIndex: 'actions',
            render: (_, { actions }) => (
                <>
                    {actions?.map((action: string) => {
                        let color = '';
                        if (action === 'add') {
                            color = 'green'
                        }
                        else if (action === 'edit') {
                            color = 'geekblue'
                        }
                        else if (action === 'delete') {
                            color = 'volcano'
                        }

                        return (
                            <Tag color={color} key={action}>
                                {action.toUpperCase()}
                            </Tag>
                        );
                    })}
                </>
            ),
        },
        // {
        //     title: '操作',
        //     key: 'operators',
        //     render: (_, record) => (
        //         <Space size="middle">
        //             <a onClick={() => onUp(record)}><UpOutlined /></a>
        //             <a onClick={() => onDown(record)}><DownOutlined /></a>
        //         </Space>
        //     ),
        // },
    ];


    const onShowAuthorize = () => {
        setOpen(true)
    }

    const onOk = async (items: API.ModuleItem[]) => {
        console.log('addAccMods', items)
        if(!props.account){
            return
        }
        const r = await setAccountModules({ acc_id: props.account.id, items: items })
        if (r.code == 0) {
            await refresh()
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
            <Table key={nanoid()} rowKey={a => a.id} loading={isLoading} expandable={{ defaultExpandAllRows: true }} pagination={false} columns={columns} dataSource={modules} />

            <SelectModuleModal isOpen={isOpen}
                initCheckedModules={accModules}
                onOk={onOk} onCancel={() => setOpen(false)} />
        </>
    )
}


export default AccountModule