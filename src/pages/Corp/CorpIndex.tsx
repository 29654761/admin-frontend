import { deleteCorps, listCorp } from "@/services/ant-design-pro/api";
import { PageContainer } from "@ant-design/pro-components";
import { FormattedMessage, useIntl } from "@umijs/max";
import { Button, Modal, Space, Table, TableProps } from "antd";
import Search from "antd/lib/input/Search";
import { createRef, useEffect, useState } from "react";
import CorpModal from "./CorpModal";



const CorpIndex: React.FC = () => {
    const [items, setItems] = useState<API.Corp[]>([])
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [page, setPage] = useState(1)
    const [search, setSearch] = useState('')
    const [pageSize, setPageSize] = useState(10)
    const [total,setTotal]=useState(0)
    const [isLoading, setLoading] = useState(false)
    const intl = useIntl();
    const modal = createRef<any>()

    useEffect(() => {
        refresh()
    }, [page, pageSize, search])

    const rowSelection = {
        selectedRowKeys,
        onChange: (selectedRowKeys: React.Key[], selectedRows: API.Corp[]) => {
            //console.log(`selectedRowKeys: ${selectedRowKeys}`, 'selectedRows: ', selectedRows);
            setSelectedRowKeys(selectedRowKeys)
        },
    };

    const columns: TableProps<API.Corp>['columns'] = [
        {
            title: intl.formatMessage({ id: 'table.id' }),
            dataIndex: 'id',
            key: 'id',
        },
        {
            title: intl.formatMessage({ id: 'table.name' }),
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: intl.formatMessage({ id: 'table.type' }),
            dataIndex: 'type',
            key: 'type',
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
                    <a onClick={() => onShowEdit(record)}><FormattedMessage id='btn.edit' /></a>
                    <a onClick={() => onDelete(record)}><FormattedMessage id='btn.delete' /></a>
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
            const r = await listCorp({ search: search, page: page, page_size: pageSize });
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

    const onShowEdit = (record: API.Corp) => {

        modal.current.showEdit(record)
    }

    const onSuccess = () => {
        refresh()
    }

    const onDelete = async (record: API.Corp) => {
        Modal.confirm({
            content: intl.formatMessage({ id: 'ask.for_delete' }),
            onOk: async () => {

                await deleteCorps({ ids: [record.id] })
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

                await deleteCorps({ ids: selectedRowKeys.map(String) })
                await refresh()
            }
        })
    }

    const onSearch = (value: string, e: any, info: any) => {
        setSearch(value)
    }




    return (
        <PageContainer>
            <Space direction="horizontal">
                <Search
                    placeholder={intl.formatMessage({ id: 'search.corp' })}
                    allowClear
                    size="middle"
                    onSearch={onSearch}
                />
                <Button color="default" variant="solid" onClick={onShowAdd}><FormattedMessage id='btn.add' /></Button>
                <Button color="danger" variant="solid" onClick={onDeleteItems}><FormattedMessage id='btn.delete' /></Button>
            </Space>
            <Table rowKey={a => a.id} expandable={{ defaultExpandAllRows: true }}
                rowSelection={{
                    type: 'checkbox',
                    ...rowSelection,
                }}
                loading={isLoading}
                pagination={pagination}
                columns={columns} dataSource={items} />

            <CorpModal onRef={modal} onSuccess={onSuccess} />
        </PageContainer>
    )
}

export default CorpIndex