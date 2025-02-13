import { AvatarDropdown, AvatarName, Footer, Question, SelectLang } from '@/components';
import { currentUser as queryCurrentUser,currentUserModules } from '@/services/ant-design-pro/api';
import { ApartmentOutlined, AppstoreOutlined, KeyOutlined, LinkOutlined, SettingOutlined, SmileOutlined, UserAddOutlined, UserOutlined } from '@ant-design/icons';
import type { Settings as LayoutSettings, MenuDataItem } from '@ant-design/pro-components';
import { SettingDrawer } from '@ant-design/pro-components';
import type {RunTimeLayoutConfig } from '@umijs/max';
import { history, Link } from '@umijs/max';
import defaultSettings from '../config/defaultSettings';
import { errorConfig } from './requestErrorConfig';

const isDev = process.env.NODE_ENV === 'development';
declare const BASE_URL:string;
const loginPath = '/user/login';
/**
 * @see  https://umijs.org/zh-CN/plugins/plugin-initial-state
 * */
export async function getInitialState(): Promise<{
  settings?: Partial<LayoutSettings>
  session?:string
  currentUser?: API.Account
  first_change_pwd?:boolean
  loading?: boolean
  modules?:API.Module[]
  fetchUserInfo?: () => Promise<API.CurrentUserResponse | undefined>
  fetchModules?:()=>Promise<API.Module[]|undefined>
}> {
  const fetchUserInfo = async () => {
    try {

      const rsp = await queryCurrentUser();
      console.log('queryCurrentUser=%o',rsp)
      return rsp.data;
    } catch (error) {
      console.error('fetchUserInfo failed:',error)
      history.push(loginPath);
    }
    return undefined;
  };

  const fetchModules=async ()=>{
    const rsp=await currentUserModules();
    console.log(rsp)
    return rsp.data?.modules;
  };

  // 如果不是登录页面，执行
  const { location } = history;

  if (location.pathname !== `${BASE_URL}${loginPath}`) {
    const currentUserRsp = await fetchUserInfo();
    console.log('currentUser=%o',currentUserRsp)
    const modules=await fetchModules();
    return {
      fetchUserInfo,
      fetchModules,
      currentUser:currentUserRsp?.account,
      first_change_pwd:currentUserRsp?.fcp,
      modules,
      settings: defaultSettings as Partial<LayoutSettings>,
    };
  }
  return {
    fetchUserInfo,
    fetchModules,
    settings: defaultSettings as Partial<LayoutSettings>,
  };
}



// ProLayout 支持的api https://procomponents.ant.design/components/layout
export const layout: RunTimeLayoutConfig = ({ initialState, setInitialState }) => {

  return {
    
    actionsRender: () => [<Question key="doc" />, <SelectLang key="SelectLang" />],
    avatarProps: {
      src: initialState?.currentUser?.avatar,
      title: <AvatarName />,
      render: (_, avatarChildren) => {
        return <AvatarDropdown>{avatarChildren}</AvatarDropdown>;
      },
    },
    waterMarkProps: {
      content: initialState?.currentUser?.name,
    },
    footerRender: () => <Footer />,
    onPageChange: () => {
      const { location } = history;
      // 如果没有登录，重定向到 login
      if (!initialState?.currentUser && location.pathname !== loginPath) {
        console.log('onPageChange: currentUser is empty, go to login page',initialState)
        
        console.log(`Redirect to ${loginPath}`)
        history.push(loginPath);
      }

      console.log('first_change_pwd',initialState?.first_change_pwd)
      if(initialState?.first_change_pwd===false&& location.pathname !== `${BASE_URL}${loginPath}`){
        console.log('onPageChange: firs changed passowd is false, go to change password')
        history.push('/user/chgpwd');
      }
    },
    links: isDev
      ? [
          <Link key="openapi" to="/umi/plugin/openapi" target="_blank">
            <LinkOutlined />
            <span>OpenAPI 文档</span>
          </Link>,
        ]
      : [],
    // 自定义 403 页面
    // unAccessible: <div>unAccessible</div>,
    // 增加一个 loading 的状态
    childrenRender: (children,prop) => {
      // if (initialState?.loading) return <PageLoading />;
      
      return (
        <>
          {children}
          {isDev && (
            <SettingDrawer
              disableUrlParams
              enableDarkTheme
              settings={initialState?.settings}
              onSettingChange={(settings) => {
                setInitialState((preInitialState) => ({
                  ...preInitialState,
                  settings,
                }));
              }}
            />
          )}
        </>
      );
    },

    /*
    menuItemRender: (menuItemProps, defaultDom) => {
      if (menuItemProps.isUrl || !menuItemProps.path) {
        return defaultDom;
      }
      
      // 支持二级菜单显示icon
      return (
        <Link to={menuItemProps.path}>
          {menuItemProps.pro_layout_parentKeys 
          && menuItemProps.pro_layout_parentKeys.length > 0 &&
          menuItemProps.icon}{defaultDom}
        </Link>
      );
    },

    menu:{
      locale:false,
      request:async ()=>{
        const menus = loopMenuItem(initialState?.modules)
        return menus;
      }
    },
*/
    ...initialState?.settings,
  };
};

/**
 * @name request 配置，可以配置错误处理
 * 它基于 axios 和 ahooks 的 useRequest 提供了一套统一的网络请求和错误处理方案。
 * @doc https://umijs.org/docs/max/request#配置
 */
export const request = {
  ...errorConfig,
};

/*
const Icons:any={
  smile:<SmileOutlined />,
  safe:<KeyOutlined />,
  module:<AppstoreOutlined />,
  role:<UserAddOutlined />,
  apartment:<ApartmentOutlined />,
  user:<UserOutlined/>,
  setting:<SettingOutlined/>,
}


const loopMenuItem=(modules:API.Module[]|undefined):MenuDataItem[]=>{

  
  if(!modules){
    return []
  }

  var menus:MenuDataItem[]=[];

  modules.forEach((mod,idx)=>{

    
    const menuItem:MenuDataItem={
      path:mod.path,
      name:mod.name,
      redirect:mod.redirect,
      component:mod.component,
      icon: mod.icon && Icons[mod.icon],
      children: mod.children&&loopMenuItem(mod.children)
    }
    menus.push(menuItem);
  })
  return menus;

}
*/
