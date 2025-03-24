import { listModule } from "@/services/ant-design-pro/api"
import { nanoid } from "@ant-design/pro-components"
import { useIntl } from "@umijs/max"
import { Checkbox, Modal, Table, TableProps } from "antd"
import { useEffect, useState } from "react"




interface SelectModuleModalProps {
    isOpen: boolean
    initCheckedModules?: API.ModuleItem[]
    onOk: (items: API.ModuleItem[]) => void
    onCancel: () => void
}

const SelectModuleModal: React.FC<SelectModuleModalProps> = (props) => {
    const intl = useIntl()
    const [isLoading, setLoading] = useState(false)
    const [isTableLoading, setTableLoading] = useState(false)
    const [modules, setModules] = useState<API.Module[]>()
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])
    const [checkedModules, setCheckedModules] = useState<API.ModuleItem[]>([])

    useEffect(() => {
        if (props.isOpen) {
            refresh()
        }
    }, [props.isOpen])



    const refresh = async () => {
        setTableLoading(true)
        setLoading(true)
        try {
            var r = await listModule()
            if (r.code == 0) {
                setModules(r.data)

                let selectedKeys: string[] = []
                let items: API.ModuleItem[] = enumModule(selectedKeys, r.data)
                console.log('init checked', selectedKeys, props.initCheckedModules)
                setSelectedRowKeys(selectedKeys)
                setCheckedModules(items)
            }
        }
        finally {
            setTableLoading(false)
            setLoading(false)
        }
    }

    const enumModule = (selectedKeys: React.Key[], mods?: API.Module[]) => {
        if (!mods) {
            return []
        }
        let items: API.ModuleItem[] = []
        mods.forEach(a => {
            var item = props.initCheckedModules?.find(b => b.mod_id == a.id)
            if (!item) {
                item = {
                    mod_id: a.id,
                    actions: a.actions
                }
            }
            else {
                selectedKeys.push(item.mod_id)
            }
            items.push(item)
            items = items.concat(enumModule(selectedKeys, a.children))
        })
        return items
    }


    const onSave = () => {

        setLoading(true)
        let items = checkedModules.filter(a => {
            return selectedRowKeys.findIndex(b => b === a.mod_id) >= 0
        })
        try {
            props.onOk(items)
        }
        finally {
            setLoading(false)
        }
    }



    const columns: TableProps<API.Module>['columns'] = [
        {
            title: intl.formatMessage({ id: 'table.name' }),
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: intl.formatMessage({ id: 'table.actions' }),
            key: 'actions',
            dataIndex: 'actions',
            render: (_, record) => (
                <>
                    {record.actions?.map((action: string) => {
                        let can = false;
                        const item = checkedModules.find(a => a.mod_id === record.id)
                        if (selectedRowKeys.find(a => a == record.id)) {
                            if (item) {
                                if (item.actions?.find(a => a === action) !== undefined) {
                                    can = true;
                                }
                            }
                        }
                        return (
                            <Checkbox defaultChecked={can} onChange={a => {
                                if (item) {
                                    if (a.target.checked) {
                                        item.actions?.push(action)
                                    }
                                    else {
                                        item.actions = item.actions?.filter(b => b !== action)
                                    }

                                    setCheckedModules([...checkedModules])
                                }
                            }}>
                                {action}
                            </Checkbox>
                        );
                    })}
                </>
            ),
        },

    ];

    const rowSelection: TableProps<API.Module>['rowSelection'] = {
        selectedRowKeys: selectedRowKeys,
        onChange: (selectedRowKeys: React.Key[], selectedRows: API.Module[], info) => {
            setSelectedRowKeys(selectedRowKeys)

            //console.log(`selectedRowKeys: ${selectedRowKeys}`, 'selectedRows: ', selectedRows);
        }
    };

    return (<Modal title={intl.formatMessage({ id: 'module' })}
        okText={intl.formatMessage({ id: 'btn.save' })}
        cancelText={intl.formatMessage({ id: 'btn.cancel' })}
        confirmLoading={isLoading}
        open={props.isOpen} onOk={onSave} onCancel={() => props.onCancel()}>
        <Table key={nanoid()}
            rowKey={a => a.id}
            expandable={{ defaultExpandAllRows: true }}
            loading={isTableLoading}
            rowSelection={{ type: 'checkbox', ...rowSelection }}
            pagination={false} columns={columns} dataSource={modules} size="small" />
    </Modal>)
}

export default SelectModuleModal