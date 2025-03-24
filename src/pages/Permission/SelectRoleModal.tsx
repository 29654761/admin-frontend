
import { listRole } from "@/services/ant-design-pro/api"
import { useIntl } from "@umijs/max"
import { Modal, Table, TableProps } from "antd"
import { useEffect, useState } from "react"


interface SelectRoleModalProps {
    isOpen?: boolean
    initSelectedRowKeys?: string[]
    onOk: (keys: string[]) => void
    onCancel: () => void
}

const SelectRoleModal: React.FC<SelectRoleModalProps> = (props) => {
    const intl = useIntl()
    const [isLoading, setLoading] = useState(false)
    const [isTableLoading, setTableLoading] = useState(false)
    const [items, setItems] = useState<API.Role[]>()
    const [page, setPage] = useState(1)
    const [pageSize, setPageSize] = useState(20)
    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([])

    useEffect(() => {
        if (props.isOpen) {
            refresh()
        }
    }, [props.isOpen, page, pageSize])

    const refresh = async () => {
        setTableLoading(true)
        setLoading(true)
        try {
            const r = await listRole({ page: page, page_size: pageSize })
            if (r.code === 0) {
                setItems(r.data?.items)
                if (props.initSelectedRowKeys) {
                    setSelectedRowKeys(props.initSelectedRowKeys)
                }
            }
        }
        finally {
            setTableLoading(false)
            setLoading(false)
        }
    }

    const pagination = {
        showSizeChanger: true,
        showQuickJumper: false,
        pageSize: pageSize,
        current: page,
        onShowSizeChange: (current: number, pageSize: number) => { setPageSize(pageSize) },
        onChange: (current: number) => { setPage(current) },
    };

    const columns: TableProps<API.Role>['columns'] = [
        {
            title: intl.formatMessage({ id: 'table.name' }),
            dataIndex: 'name',
            key: 'name',
        },


    ];



    const rowSelection: TableProps<API.Role>['rowSelection'] = {
        selectedRowKeys: selectedRowKeys,
        onChange: (selectedRowKeys: React.Key[], selectedRows: API.Role[], info) => {
            setSelectedRowKeys(selectedRowKeys.map(String))

            //console.log(`selectedRowKeys: ${selectedRowKeys}`, 'selectedRows: ', selectedRows);
        }
    };


    const onSave = () => {
        props.onOk(selectedRowKeys)
    }

    return (<Modal title={intl.formatMessage({ id: 'role' })}
        okText={intl.formatMessage({ id: 'btn.save' })}
        cancelText={intl.formatMessage({ id: 'btn.cancel' })}
        confirmLoading={isLoading}
        open={props.isOpen} onOk={onSave} onCancel={() => props.onCancel()}>
        <Table
            rowKey={a => a.id}
            loading={isTableLoading}
            expandable={{ defaultExpandAllRows: true }}
            rowSelection={{ type: 'checkbox', ...rowSelection }}
            pagination={pagination} columns={columns} dataSource={items} size="small" />
    </Modal>)
}

export default SelectRoleModal