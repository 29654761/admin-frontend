import { deleteSystemOptions, listSystemOption } from "@/services/ant-design-pro/api";
import { PageContainer } from "@ant-design/pro-components";
import { Access, FormattedMessage, useAccess, useIntl } from "@umijs/max";
import { Button, Modal, Space, Table, TableProps } from "antd";
import Search from "antd/lib/input/Search";
import { createRef, useEffect, useState } from "react"
import SystemOptionModal from "./SystemOptionModal";




const SystemOptionIndex: React.FC = () => {

    const [items, setItems] = useState<API.SystemOption[]>([])
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [search, setSearch] = useState('')
    const intl = useIntl();
    const modal = createRef<any>()
    const access = useAccess()

    useEffect(() => {
        refresh()
    }, [search])

    const refresh = async () => {
        const r = await listSystemOption({ search: search });
        setItems(r.data?.items!)
    }

    const onSearch = (value: string, e: any, info: any) => {
        setSearch(value)
    }

    const onShowAdd = () => {
        modal.current.showAdd()
    }

    const onShowEdit = (record: API.SystemOption) => {

        modal.current.showEdit(record)
    }

    const onDelete = (record: API.SystemOption) => {
        Modal.confirm({
            content: intl.formatMessage({ id: 'ask.for_delete' }),
            onOk: async () => {

                await deleteSystemOptions({ names: [record.name] })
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

                await deleteSystemOptions({ names: selectedRowKeys.map(String) })
                await refresh()
            }
        })
    }

    const onSuccess = () => {
        refresh()
    }

    const rowSelection = {
        selectedRowKeys,
        onChange: (selectedRowKeys: React.Key[], selectedRows: API.SystemOption[]) => {
            //console.log(`selectedRowKeys: ${selectedRowKeys}`, 'selectedRows: ', selectedRows);
            setSelectedRowKeys(selectedRowKeys)
        },
    };

    const columns: TableProps<API.SystemOption>['columns'] = [
        {
            title: intl.formatMessage({ id: 'table.name' }),
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: intl.formatMessage({ id: 'table.value' }),
            dataIndex: 'value',
            key: 'value',
        },
        {
            title: intl.formatMessage({ id: 'table.desc' }),
            dataIndex: 'desc',
            key: 'desc',
        },

        {
            title: intl.formatMessage({ id: 'table.actions' }),
            key: 'operators',
            render: (_, record) => (
                <Space size="middle">
                    <Access accessible={access.canOptionsAction('edit')}>
                        <a onClick={() => onShowEdit(record)}><FormattedMessage id='btn.edit' /></a>
                    </Access>
                    <Access accessible={access.canOptionsAction('delete')}>
                        <a onClick={() => onDelete(record)}><FormattedMessage id='btn.delete' /></a>
                    </Access>
                </Space>
            ),
        },
    ];

    return (
        <PageContainer>
            <Space direction="horizontal">
                <Search
                    placeholder={intl.formatMessage({ id: 'search.account' })}
                    allowClear
                    size="middle"
                    onSearch={onSearch}
                />
                <Access accessible={access.canOptionsAction('add')}>
                    <Button color="default" variant="solid" onClick={onShowAdd}><FormattedMessage id='btn.add' /></Button>
                </Access>
                <Access accessible={access.canOptionsAction('delete')}>
                    <Button color="danger" variant="solid" onClick={onDeleteItems}><FormattedMessage id='btn.delete' /></Button>
                </Access>
            </Space>
            <Table rowKey={a => a.name} expandable={{ defaultExpandAllRows: true }}
                rowSelection={{
                    type: 'checkbox',
                    ...rowSelection,
                }}
                pagination={false}
                columns={columns} dataSource={items} />

            <SystemOptionModal onRef={modal} onSuccess={onSuccess} />
        </PageContainer>
    )
}

export default SystemOptionIndex