
import { useQuery } from "@/services/ant-design-pro/utils"
import { useIntl } from "@umijs/max"
import { Tabs } from "antd"
import { useEffect, useState } from "react"
import AccountModule from "./AccountModule"
import { PageContainer } from "@ant-design/pro-components"
import { getAccount } from "@/services/ant-design-pro/api"
import CombinedModule from "./CombinedModule"
import AccountRole from "./AccountRole"


const AccountPermission: React.FC = () => {
    const intl = useIntl()
    const query = useQuery()
    const [account,setAccount]=useState<API.Account>()
    useEffect(() => {
        const id=query.get('id')
        if(id){
            getAccount({id:id}).then((r)=>{
                if(r.code==0){
                    setAccount(r.data?.item!)
                }
            })
        }
    }, [])

    const onChange = (key: string) => {
        console.log(key);
    };

    return (
        <PageContainer header={{
            title:intl.formatMessage({id:'auth.title'},{name:account?.name})
        }}>
            <Tabs
                onChange={onChange}
                items={[
                    {
                        label: intl.formatMessage({ id: 'module' }),
                        key: 'module',
                        children: <AccountModule account={account} />,
                    },
                    {
                        label: intl.formatMessage({ id: 'role' }),
                        key: 'role',
                        children: <AccountRole account={account} />
                    },
                    {
                        label: intl.formatMessage({ id: 'combined' }),
                        key: 'combined',
                        children: <CombinedModule account={account} />,
                    },
                ]}
            />
        </PageContainer>
    )
}

export default AccountPermission