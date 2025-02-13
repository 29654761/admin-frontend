import { listCombinedModules } from "@/services/ant-design-pro/api"
import { nanoid } from "@ant-design/pro-components"
import { FormattedMessage, useIntl } from "@umijs/max"
import { Button, Row, Space, Table, TableProps, Tag } from "antd"
import { useEffect, useState } from "react"


interface CombinedModuleProps {
    account?: API.Account
}

const CombinedModule: React.FC<CombinedModuleProps> = (props) => {
    const intl = useIntl()
    const [modules, setModules] = useState<API.Module[]>()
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
            var r = await listCombinedModules({ acc_id: props.account.id })
            if (r.code == 0) {
                setModules(r.data!.modules)
            }
        }
        finally {
                setLoading(false)
            }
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

        return (
            <>
                <Space direction="horizontal">
                    <Button color="default" variant="solid" onClick={refresh}><FormattedMessage id='btn.refresh' /></Button>
                </Space>
                <Table key={nanoid()} rowKey={a => a.id} loading={isLoading} expandable={{ defaultExpandAllRows: true }} pagination={false} columns={columns} dataSource={modules} />
            </>
        )
    }


    export default CombinedModule