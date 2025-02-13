// @ts-ignore
/* eslint-disable */
import { getLocale, request } from '@umijs/max';
import { createHmac} from 'crypto';

declare const API_URL:string;

//const ApiServer="http://localhost:5000/admin"


function signPassword(password: string) {
  let hmac = createHmac('sha256', '3F4A8D0F-602D-47B1-8180-76246DAAC4A1')
  hmac.update(password, 'utf8');
  return hmac.digest('hex').toLowerCase();
}

function signRequest(body: string, ts: number) {
  const s = body + ts
  let hmac = createHmac('sha256', '883F5AB8-F432-4A46-A938-BE620BC59703')
  hmac.update(s, 'utf8');
  return hmac.digest('hex').toLowerCase();
}


async function requestFor<T>(path: string, data?: any) {

  let session = sessionStorage.getItem('session')
  if (!session) {
    session = '';
  }

  let body = undefined;
  if (data) {
    body = JSON.stringify(data);
  }
  const ts = Math.floor(Date.now() / 1000)
  const signature = signRequest(body ? body : '', ts)

  const lang = getLocale()
  let rsp = await request<API.Response<T>>(`${API_URL}${path}`, {
    method: 'POST',
    data: body,
    headers: {
      'Content-Type': 'application/json',
      'Admin-Session': session,
      'Admin-Signature': signature,
      'Admin-Timestamp': ts,
      'Accept-Language': lang,
    }
  });

  return rsp;
}


async function requestFormData<T>(path: string, data?: FormData) {

  let session = sessionStorage.getItem('session')
  if (!session) {
    session = '';
  }
  
  const lang = getLocale()
  let rsp = await request<API.Response<T>>(`${API_URL}${path}`, {
    method: 'POST',
    data: data,
    headers: {
      'Admin-Session': session,
      'Accept-Language': lang,
    }
  });

  return rsp;
}


/** 登录接口 */
export async function login(req: API.LoginRequest) {
  req.password = signPassword(req.password);

  return requestFor<API.LoginResponse>('/auth/login', req);
}


/** 退出登录接口 */
export async function logout() {
  return requestFor<any>('/auth/logout');
}

export async function changePwd(req:API.ChangePasswordRequest) {
  req.new_pwd = signPassword(req.new_pwd);
  req.old_pwd = signPassword(req.old_pwd);
  return requestFor<any>('/auth/change-pwd',req);
}

/** 获取当前的用户 */
export async function currentUser() {
  return requestFor<API.CurrentUserResponse>('/auth/current-user');
}


/** 获取当前用户的模块 */
export async function currentUserModules() {
  return requestFor<API.CurrentUserModulesRequest>('/auth/current-user-modules');
}

/** 获取所有模块配置 */
export async function listModule() {
  return await requestFor<API.Module[]>('/module/list')
}

/** 更新模块配置 */
export async function updateModule(req: API.UpdateModuleRequest) {
  return await requestFor<object>('/module/update', req)
}

export async function listAccountModules(req:API.AccountModulesRequest) {
  return await requestFor<API.AccountModulesResponse>('/module/account-modules',req)  
}
export async function listCombinedModules(req:API.CombinedModulesRequest) {
  return await requestFor<API.CombinedModulesResponse>('/module/combined-modules',req)  
}


/** 获取角色列表 */
export async function listRole(req: API.ListRoleRequest) {
  return await requestFor<API.ListRoleResponse>('/role/list', req)
}

/** 添加角色 */
export async function addRole(req: API.AddRoleRequest) {
  return await requestFor<any>('/role/add', req)
}
/** 更新角色 */
export async function updateRole(req: API.UpdateRoleRequest) {
  return await requestFor<any>('/role/update', req)
}

export async function getRole(req:API.GetRoleRequest) {
  return await requestFor<API.GetRoleResponse>('/role/get', req)
}
export async function deleteRoles(req:API.DeleteRoleRequest) {
  return await requestFor<any>('/role/delete', req)
}
/** 设置角色模块 */
export async function setRoleModules(req: API.SetRoleModulesRequest) {
  return await requestFor<any>('/role/set-modules', req)
}

export async function getRoleModules(req: API.GetRoleModulesRequest) {
  return await requestFor<API.GetRoleModulesResponse>('/role/get-modules', req)
}


export async function getAccountRoles(req:API.GetAccountRolesRequest) {
  return await requestFor<API.GetAccountRolesResponse>('/role/account-roles',req)  
}

export async function setAccountRoles(req:API.SetAccountRolesRequest) {
  return await requestFor<any>('/role/set-account-roles',req) 
}


export async function listAccount(req: API.ListAccountRequest) {
  return await requestFor<API.ListAccountResponse>('/account/list', req);
}

export async function addAccount(req: API.AddAccountRequest) {

  req.password = signPassword(req.password)
  return await requestFor<API.AddAccountResponse>('/account/add', req);
}

export async function updateAccount(req: API.UpdateAccountRequest) {
  if (req.password) {
    req.password = signPassword(req.password)
  }
  return await requestFor<API.UpdateAccountResponse>('/account/edit', req);
}

export async function deleteAccounts(req: API.DeleteAccountsRequest) {
  return await requestFor<any>('/account/delete', req);
}

export async function getAccount(req:API.GetAccountRequest) {
  return await requestFor<API.GetAccountResponse>('/account/get',req)
}


export async function listCorp(req: API.ListCorpRequest) {
  return await requestFor<API.ListCorpResponse>('/corp/list', req)
}

export async function addCorp(req:API.AddCorpRequest) {
  return await requestFor<API.AddCorpResponse>('/corp/add',req)
}


export async function updateCorp(req:API.UpdateCorpRequest) {
  return await requestFor<API.UpdateCorpResponse>('/corp/edit',req)
}

export async function getCorp(req:API.GetCorpRequest) {
  return await requestFor<API.GetCorpResponse>('/corp/get',req)
}

export async function deleteCorps(req: API.DeleteCorpsRequest) {
  return await requestFor<any>('/corp/delete', req)
}




export async function listSystemOption(req: API.ListSystemOptionRequest) {
  return await requestFor<API.ListSystemOptionResponse>('/system-option/list', req)
}

export async function addSystemOption(req: API.AddSystemOptionRequest) {
  return await requestFor<any>('/system-option/add', req)
}

export async function updateSystemOption(req: API.UpdateSystemOptionRequest) {
  return await requestFor<any>('/system-option/edit', req)
}

export async function deleteSystemOptions(req: API.DeleteSystemOptionsRequest) {
  return await requestFor<any>('/system-option/delete', req)
}

export async function setAccountModules(req:API.SetAccountModulesRequest) {
  return await requestFor<any>('/module/set-account-modules',req)  
}


