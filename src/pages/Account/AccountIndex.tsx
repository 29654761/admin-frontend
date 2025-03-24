import { deleteAccounts, listAccount } from "@/services/ant-design-pro/api"
import { PageContainer } from "@ant-design/pro-components"
import { FormattedMessage, useIntl, history, useAccess, Access } from "@umijs/max";
import { TableProps, Tag, Space, Table, Button, Modal } from "antd"
import Search from "antd/lib/input/Search";
import { createRef, useEffect, useState } from "react"
import AccountModal from "./AccountModal";



const AccountIndex: React.FC = () => {

    const [items, setItems] = useState<API.Account[]>([])
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [page, setPage] = useState(1)
    const [search, setSearch] = useState('')
    const [pageSize, setPageSize] = useState(10)
    const [total,setTotal]=useState(0)
    const [isLoading, setLoading] = useState(false)
    const intl = useIntl();
    const access = useAccess()
    const modal = createRef<any>()

    useEffect(() => {
        refresh()
    }, [page, pageSize, search])

    const rowSelection = {
        selectedRowKeys,
        onChange: (selectedRowKeys: React.Key[], selectedRows: API.Account[]) => {
            //console.log(`selectedRowKeys: ${selectedRowKeys}`, 'selectedRows: ', selectedRows);
            setSelectedRowKeys(selectedRowKeys)
        },
    };

    const columns: TableProps<API.Account>['columns'] = [
        {
            title: intl.formatMessage({ id: 'table.username' }),
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: intl.formatMessage({ id: 'table.nickname' }),
            dataIndex: 'nickname',
            key: 'nickname',
        },
        {
            title: intl.formatMessage({ id: 'table.state' }),
            key: 'active',
            dataIndex: 'active',
            render: (_, { active }) => {


                let color = '';
                let text = intl.formatMessage({ id: 'state.disabled' })
                if (active) {
                    color = 'green'
                    text = intl.formatMessage({ id: 'state.enabled' })
                }
                else {
                    color = 'volcano'
                    text = intl.formatMessage({ id: 'state.disabled' })
                }

                return (
                    <Tag color={color}>
                        {text}
                    </Tag>
                );
            },
        },
        {
            title: intl.formatMessage({ id: 'table.created_at' }),
            dataIndex: 'created_at',
            key: 'created_at',
            render: (_, { created_at }) => {
                const dt = new Date(created_at * 1000)
                return (
                    <Space size="middle">
                        {dt.toLocaleString()}
                    </Space>
                );
            },
        },
        {
            title: intl.formatMessage({ id: 'table.updated_at' }),
            dataIndex: 'updated_at',
            key: 'updated_at',
            render: (_, { updated_at }) => {
                const dt = new Date(updated_at * 1000)
                return (
                    <Space size="middle">
                        {dt.toLocaleString()}
                    </Space>
                );
            },
        },

        {
            title: intl.formatMessage({ id: 'table.actions' }),
            key: 'operators',
            render: (_, record) => (
                <Space size="middle">
                    <a onClick={() => onPermission(record)}><FormattedMessage id='btn.permission' /></a>
                    <Access accessible={access.canAccountAction('edit')}>
                        <a onClick={() => onShowEdit(record)}><FormattedMessage id='btn.edit' /></a>
                    </Access>
                    <Access accessible={access.canAccountAction('delete')}>
                        <a onClick={() => onDelete(record)}><FormattedMessage id='btn.delete' /></a>
                    </Access>
                </Space>
            ),
        },
    ];

    const pagination = {
        showSizeChanger: true,
        showQuickJumper: false,
        pageSize: pageSize,
        current: page,
        total:total,
        onShowSizeChange: (current: number, pageSize: number) => { setPageSize(pageSize) },
        onChange: (current: number) => { setPage(current) },
    };

    const refresh = async () => {
        setLoading(true)
        try {
            const r = await listAccount({ search: search, page: page, page_size: pageSize });
            setItems(r.data?.items!)
            setTotal(r.data?.total!)
        }
        finally {
            setLoading(false)
        }
    }

    const onShowAdd = () => {
        modal.current.showAdd()
    }

    const onShowEdit = (record: API.Account) => {

        modal.current.showEdit2(record)
    }

    const onSuccess = () => {
        refresh()
    }

    const onDelete = async (record: API.Account) => {
        Modal.confirm({
            content: intl.formatMessage({ id: 'ask.for_delete' }),
            onOk: async () => {

                await deleteAccounts({ ids: [record.id] })
                await refresh()
            }
        })
    }
    const onDeleteItems = async () => {

        if (selectedRowKeys.length == 0) {
            return;
        }

        Modal.confirm({
            content: intl.formatMessage({ id: 'ask.for_delete' }),
            onOk: async () => {
                //console.log(selectedRowKeys)

                await deleteAccounts({ ids: selectedRowKeys.map(String) })
                await refresh()
            }
        })
    }

    const onSearch = (value: string, e: any, info: any) => {
        setSearch(value)
    }

    const onPermission = (record: API.Account) => {
        history.push(`/account/permission?id=${record.id}`)
    }


    return (
        <PageContainer>
            <Space direction="horizontal">
                <Search
                    placeholder={intl.formatMessage({ id: 'search.account' })}
                    allowClear
                    size="middle"
                    onSearch={onSearch}
                />
                <Access accessible={access.canAccountAction('add')}>
                    <Button color="default" variant="solid" onClick={onShowAdd}><FormattedMessage id='btn.add' /></Button>
                </Access>
                <Access accessible={access.canAccountAction('delete')}>
                    <Button color="danger" variant="solid" onClick={onDeleteItems}><FormattedMessage id='btn.delete' /></Button>
                </Access>
            </Space>
            <Table rowKey={a => a.id} expandable={{ defaultExpandAllRows: true }}
                rowSelection={{
                    type: 'checkbox',
                    ...rowSelection,
                }}
                loading={isLoading}
                pagination={pagination}
                columns={columns} dataSource={items} />

            <AccountModal onRef={modal} onSuccess={onSuccess} />
        </PageContainer>
    )
}

export default AccountIndex