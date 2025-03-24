import { deleteRoles, listRole } from "@/services/ant-design-pro/api"
import { PageContainer } from "@ant-design/pro-components"
import { FormattedMessage, useIntl, history, useAccess, Access, Link } from "@umijs/max"
import { Button, Modal, Space, Table, TableProps, Tag } from "antd"
import Search from "antd/lib/input/Search"
import { createRef, useEffect, useState } from "react"
import RoleModal from "./RoleModal"


const Role: React.FC = () => {

    const [roles, setRoles] = useState<API.Role[]>()
    const [page, setPage] = useState(1)
    const [search, setSearch] = useState('')
    const [pageSize, setPageSize] = useState(10)
    const [total,setTotal]=useState(0)
    const [isLoading, setLoading] = useState(false)
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const modal = createRef<any>()
    const intl = useIntl();
    const access = useAccess();

    useEffect(() => {
        refresh()
    }, [page, pageSize, search])

    const refresh = async () => {
        setLoading(true)
        try {
            const r = await listRole({ search: search, page: page, page_size: pageSize })
            if (r.code === 0) {
                setRoles(r.data?.items)
                setTotal(r.data?.total!)
            }
        }
        finally {
            setLoading(false)
        }
    }

    const rowSelection = {
        selectedRowKeys: selectedRowKeys,
        onChange: (selectedRowKeys: React.Key[], selectedRows: API.Role[]) => {
            setSelectedRowKeys(selectedRowKeys)
        },
    };

    const onSearch = (value: string, e: any, info: any) => {
        setSearch(value)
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
        {
            title: intl.formatMessage({ id: 'table.state' }),
            key: 'visible',
            dataIndex: 'visible',
            render: (_, { visible }) => {


                let color = '';
                let text = intl.formatMessage({ id: 'state.disabled' })
                if (visible) {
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
            title: intl.formatMessage({ id: 'table.actions' }),
            key: 'operators',
            render: (_, record) => (
                <Space size="middle">
                    <Link to={`/permission/role/modules?id=${record.id}`}><FormattedMessage id='btn.permission' /></Link>
                    <Access accessible={access.canRoleAction('edit')}>
                        <a onClick={() => onShowEdit(record)}><FormattedMessage id='btn.edit' /></a>
                    </Access>
                    <Access accessible={access.canRoleAction('delete')}>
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
        onShowSizeChange: (current: number, pageSize: number) => { setPageSize(pageSize) },
        onChange: (current: number) => { setPage(current) },
    };


    const onDelete = async (record: API.Role) => {
        Modal.confirm({
            content: intl.formatMessage({ id: 'ask.for_delete' }),
            onOk: async () => {

                await deleteRoles({ ids: [record.id] })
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

                await deleteRoles({ ids: selectedRowKeys.map(String) })
                await refresh()
            }
        })
    }

    const onShowAdd = () => {
        modal.current.showAdd()
    }

    const onShowEdit = (record: API.Role) => {
        modal.current.showEdit(record)
    }


    return (
        <PageContainer>
            <Space direction="horizontal">
                <Search
                    placeholder={intl.formatMessage({ id: 'search.role' })}
                    allowClear
                    size="middle"
                    onSearch={onSearch}
                />
                <Access accessible={access.canRoleAction('add')}>
                    <Button color="default" variant="solid" onClick={onShowAdd}><FormattedMessage id='btn.add' /></Button>
                </Access>
                <Access accessible={access.canRoleAction('delete')}>
                    <Button color="danger" variant="solid" onClick={onDeleteItems}><FormattedMessage id='btn.delete' /></Button>
                </Access>
            </Space>
            <Table rowKey={a => a.id} expandable={{ defaultExpandAllRows: true }}
                rowSelection={{
                    type: 'checkbox',
                    ...rowSelection,
                }}
                pagination={pagination}
                columns={columns} dataSource={roles} />
            <RoleModal onRef={modal} onSuccess={refresh} />
        </PageContainer>
    )
}

export default Role