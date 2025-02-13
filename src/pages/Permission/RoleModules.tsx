import { nanoid, PageContainer } from '@ant-design/pro-components';
import React, { useEffect, useState } from 'react';
import { Access, FormattedMessage, useAccess, useIntl, useModel } from '@umijs/max';
import { Button, message, Row, Space, Switch, Table, TableProps, Tag } from 'antd';
import { DownOutlined, UpOutlined } from '@ant-design/icons';
import { getRoleModules, setRoleModules as apiSetRoleModules, getRole } from '@/services/ant-design-pro/api';
import { useQuery } from '@/services/ant-design-pro/utils';
import SelectModuleModal from './SelectModuleModal';




const Module: React.FC = () => {
    const [isOpen, setOpen] = useState(false)
    const [modules, setModules] = useState<API.Module[]>()
    const [roleModules, setRoleModules] = useState<API.ModuleItem[]>([])
    const [isLoading, setLoading] = useState(false)
    const [role, setRole] = useState<API.Role>()
    const intl = useIntl();
    const query = useQuery()
    const access = useAccess()

    useEffect(() => {
        const id = query.get('id')
        if (id) {
            getRole({ id: id }).then((r) => {
                if (r.code == 0 && r.data) {
                    setRole(r.data.item)
                }
            })
        }
    }, [])
    useEffect(() => {
        refresh()
    }, [])

    const refresh = async () => {
        setLoading(true)
        try {
            const id = query.get('id')
            if (id) {
                var r = await getRoleModules({ role_id: id })
                if (r.code === 0) {
                    setModules(r.data?.items)
                    let items: API.ModuleItem[] = enumModule(r.data?.items)
                    setRoleModules(items)
                }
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
            title: intl.formatMessage({ id: 'table.name' }),
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: intl.formatMessage({ id: 'table.path' }),
            dataIndex: 'path',
            key: 'path',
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
    ];




    const onShowAuthorize = () => {
        setOpen(true)
    }


    const onOk = async (items: API.ModuleItem[]) => {
        console.log('addRoleMods', items)
        const id = query.get('id')
        if (id) {
            const r = await apiSetRoleModules({ role_id: id, items: items })
            if (r.code == 0) {
                await refresh()
                setOpen(false)
            }
        }
    }

    return (
        <PageContainer
            onBack={() => history.back()}
            header={{
                title: intl.formatMessage({ id: 'auth.title' }, { name: role?.name })
            }}>
            <Space direction="horizontal">
                <Button color="default" variant="solid" onClick={refresh}><FormattedMessage id='btn.refresh' /></Button>
                <Access accessible={access.canRoleAction('edit')}>
                    <Button color="danger" variant="solid" onClick={onShowAuthorize}><FormattedMessage id='btn.authorize' /></Button>
                </Access>
            </Space>
            <Table key={nanoid()} rowKey={a => a.id} loading={isLoading} expandable={{ defaultExpandAllRows: true }} pagination={false} columns={columns} dataSource={modules} />
            <SelectModuleModal isOpen={isOpen}
                initCheckedModules={roleModules}
                onOk={onOk} onCancel={() => setOpen(false)} />
        </PageContainer>
    )
}

export default Module



function moveUp(modules?: API.Module[], node?: API.Module): boolean {
    if (!modules) {
        return false;
    }


    for (let i = 0; i < modules.length; i++) {
        let mod = modules[i];
        if (mod.id == node?.id) {
            const idx = i - 1;
            if (idx < 0 || idx >= modules.length) {
                return false;
            }

            let tmp = modules[idx]
            modules[idx] = modules[i]
            modules[i] = tmp

            return true;
        }

        const sub = moveUp(mod.children, node)
        if (sub) {
            return true;
        }
    }

    return false
}



function moveDown(modules?: API.Module[], node?: API.Module): boolean {
    if (!modules) {
        return false;
    }


    for (let i = 0; i < modules.length; i++) {
        const mod = modules[i];
        if (mod.id == node?.id) {
            const idx = i + 1;
            if (idx < 0 || idx >= modules.length) {
                return false;
            }

            let tmp = modules[idx]
            modules[idx] = modules[i]
            modules[i] = tmp
            return true;
        }

        const sub = moveDown(mod.children, node)
        if (sub) {
            return false;
        }
    }

    return false
}

function collect(modules?: API.Module[]): API.Module[] {
    var mods: API.Module[] = []
    modules?.forEach((mod, idx) => {
        //mod.order=idx  //改变顺序
        mods.push(mod);
        const sub = collect(mod.children)
        //Object.assign(order,sub)
        mods = mods.concat(sub)
    });
    return mods
}