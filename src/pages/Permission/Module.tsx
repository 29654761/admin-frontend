import { nanoid, PageContainer } from '@ant-design/pro-components';
import React, { useEffect, useState } from 'react';
import { FormattedMessage, useAccess, useIntl, useModel } from '@umijs/max';
import { Button, message, Row, Space, Switch, Table, TableProps, Tag } from 'antd';
import { DownOutlined, UpOutlined } from '@ant-design/icons';
import { listModule, updateModule } from '@/services/ant-design-pro/api';




const Module: React.FC = () => {
    const [modules,setModules]=useState<API.Module[]>()
    const [isLoading, setLoading] = useState(false)
    const intl = useIntl();
    const access=useAccess()

    useEffect(()=>{
        refresh()
    },[])

    const refresh=async ()=>{
        setLoading(true)
        try{
            const r=await listModule();
            if(r.code==0){
                setModules(r.data)
            }
        }
        finally{
            setLoading(false)
        }
    }

    const columns: TableProps<API.Module>['columns'] = [
        {
            title: intl.formatMessage({id:'table.id'}),
            dataIndex: 'id',
            key: 'name',
        },
        {
            title:  intl.formatMessage({id:'table.name'}),
            dataIndex: 'name',
            key: 'name',
        },
        {
            title:  intl.formatMessage({id:'table.path'}),
            dataIndex: 'path',
            key: 'path',
        },
        {
            title:  intl.formatMessage({id:'table.actions'}),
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
        {
            title: intl.formatMessage({id:'state.enabled'}),
            key:'visible',
            dataIndex:'visible',
            render:(_, record) => (
                <Switch disabled={!access.canModuleAction('edit')} size="small" checked={record.visible}  onChange={(checked)=>onVisibleChanged(record,checked)}/>
            )
        }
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


    const onUp = (record: API.Module) => {
        let b=moveUp(modules,record)
        if(b){
            let clone=[...modules!]
            setModules(clone)
            console.log(clone)
        }
    }

    const onDown = (record: API.Module) => {
        const b=moveDown(modules,record)
        if(b){
            let clone=[...modules!]
            setModules(clone)
            console.log(clone)
        }
    }

    const onVisibleChanged=(record:API.Module,checked:boolean)=>{
        record.visible=checked;
        let clone=[...modules!]
        setModules(clone)
    }

    const onSave=async ()=>{
        var req:API.UpdateModuleRequest={
            modules:collect(modules)
        }
        var rsp=await updateModule(req)
        if(rsp.code==0){
            message.success(intl.formatMessage({id:'tips.save_ok'}))
        }
    }
    

    return (
        <PageContainer>
            <Table key={nanoid()} rowKey={a => a.id} loading={isLoading} expandable={{ defaultExpandAllRows: true }} pagination={false} columns={columns} dataSource={modules} />
            <Row justify='center' align='middle' style={{padding:'10px'}}>
                <Button loading={isLoading} onClick={onSave} type="primary" style={{width:200}}><FormattedMessage id='btn.save' /></Button>
            </Row>
        </PageContainer>
    )
}

export default Module



function moveUp(modules?:API.Module[],node?:API.Module):boolean{
    if(!modules){
        return false;
    }


    for(let i=0;i<modules.length;i++){
        let mod=modules[i];
        if(mod.id==node?.id){
            const idx=i-1;
            if(idx<0||idx>=modules.length){
                return false;
            }
        
            let tmp=modules[idx]
            modules[idx]=modules[i]
            modules[i]=tmp

            return true;
        }

        const sub=moveUp(mod.children,node)
        if(sub){
            return true;
        }
    }

    return false
}



function moveDown(modules?:API.Module[],node?:API.Module):boolean{
    if(!modules){
        return false;
    }


    for(let i=0;i<modules.length;i++){
        const mod=modules[i];
        if(mod.id==node?.id){
            const idx=i+1;
            if(idx<0||idx>=modules.length){
                return false;
            }
        
            let tmp=modules[idx]
            modules[idx]=modules[i]
            modules[i]=tmp
            return true;
        }

        const sub=moveDown(mod.children,node)
        if(sub){
            return false;
        }
    }

    return false
}

function collect(modules?:API.Module[]):API.Module[]{
    var mods:API.Module[]=[]
    modules?.forEach((mod,idx) => {
        //mod.order=idx  //改变顺序
        mods.push(mod);
        const sub=collect(mod.children)
        //Object.assign(order,sub)
        mods=mods.concat(sub)
    });
    return mods
}