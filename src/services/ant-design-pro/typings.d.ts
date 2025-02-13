// @ts-ignore
/* eslint-disable */

declare namespace API {


  type Response<T> = {
    code: int
    msg?: string
    data?: T
  }


  type Account = {
    id: string
    name: string
    nickname: string
    avatar: string
    active: boolean
    created_at: number
    updated_at: number
  }


  type Module = {
    id: string
    preant_id: string
    name: string
    visible: boolean
    order: int
    path: string
    actions?: string[]
    children?: Module2[]
  }



  type LoginRequest = {
    username: string
    password: string
  }

  type LoginResponse = {
    session: string
    fcp: boolean
  }


  type LoginResult = {
    status?: string;
    type?: string;
    currentAuthority?: string;
  };

  type LoginParams = {
    username?: string;
    password?: string;
    autoLogin?: boolean;
    type?: string;
  };

  type CurrentUserRequest = {
    session: string
  }

  type CurrentUserResponse = {
    account: Account
    fcp?: boolean
  }

  type CurrentUserModulesRequest = {
    modules?: Module[]
  }

  type ReorderModuleRequest = {
    orders: any
  }

  type ChangePasswordRequest = {
    old_pwd: string
    new_pwd: string
  }






  type UpdateModuleRequest = {
    modules: Module2[]
  }


  type Role = {
    id: string
    name: string
    visible: boolean
  }

  type ListRoleRequest = {
    search?: string
    page: number
    page_size: number
  }

  type ListRoleResponse = {
    total?: number
    items: Role[]
  }

  type AddRoleRequest = {
    name: string
    visible: boolean
  }
  type UpdateRoleRequest = {
    id: string
    name?: string
    visible?: boolean
  }
  type GetRoleRequest={
    id:string
  }
  type GetRoleResponse={
    item:Role
  }
  type DeleteRoleRequest = {
    ids: string[]
  }
  type ModuleItem={
    mod_id: string
    actions?: string[]
  }

  type SetRoleModulesRequest={
    role_id:string
    items:RoleModuleItem[]
  }

  type GetRoleModulesRequest={
    role_id:string
  }
  type GetRoleModulesResponse={
    items:Module[]
  }

  type ListAccountRequest = {
    search?: string
    page: number
    page_size: number
  }

  type ListAccountResponse = {
    total?: number
    items: Account[]
  }


  type AddAccountRequest = {
    name: string
    password: string
    nickname: string
    avatar: string
    active: boolean
  }

  type AddAccountResponse = {
    item: API.Account
  }

  type UpdateAccountRequest = {
    id: string
    name?: string
    password?: string
    nickname?: string
    avatar?: string
    active?: boolean
  }

  type UpdateAccountResponse = {
    item: API.Account
  }

  type DeleteAccountsRequest = {
    ids: string[]
  }

  type GetAccountRequest = {
    id: string
  }

  type GetAccountResponse = {
    item: API.Account
  }




  type Corp = {
    id: string
    name: string
    type: CorpType
    created_at: number
    updated_at: number
  }

  type CorpDepartment = {
    id: string
    corp_id: string
    parent_id?: string
    name: string
    type: CorpDepartmentType

  }

  type ListCorpRequest = {
    search?: string
    page: number
    page_size: number
  }

  type ListCorpResponse = {
    total: number,
    items: Corp[],
  }



  type AddCorpRequest = {
    name: string
    type: CorpType
  }

  type AddCorpResponse = {
    item: Corp
  }

  type UpdateCorpRequest = {
    id: string
    name?: string
    type?: CorpType
  }

  type UpdateCorpResponse = {
    item: Corp
  }

  type GetCorpRequest={
    id:string
  }
  type GetCorpResponse={
    item:Corp
  }

  type DeleteCorpsRequest = {
    ids: string[]
  }



  type SystemOption = {
    name: string
    value: string
    desc: string
  }

  type ListSystemOptionRequest = {
    search: string

  }

  type ListSystemOptionResponse = {
    items: SystemOption[]
  }

  type AddSystemOptionRequest = {
    name: string
    value: string
    desc: string
  }

  type AddSystemOptionResponse = {
    item: SystemOption
  }

  type UpdateSystemOptionRequest = {
    name: string
    value?: string
    desc?: string
  }

  type UpdateSystemOptionResponse = {
    item: SystemOption
  }

  type DeleteSystemOptionsRequest = {
    names: string[]
  }

  type AccountModulesRequest = {
    acc_id: string
  }
  type AccountModulesResponse = {
    modules: Module[]
  }

  type CombinedModulesRequest = {
    acc_id: string
  }
  type CombinedModulesResponse = {
    modules: Module[]
  }

  type GetAccountRolesRequest = {
    acc_id: string
  }
  type GetAccountRolesResponse = {
    items: Role[]
  }

  type SetAccountRolesRequest = {
    acc_id: string
    role_ids:string[]
  }

  type ModuleItem={
    mod_id: string
    actions?: string[]
  }

  type SetAccountModulesRequest={
    acc_id:string
    items:ModuleItem[]
  }
}
