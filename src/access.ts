/**
 * @see https://umijs.org/docs/max/access#access
 * */
export default function access(initialState: { currentUser?: API.Account, modules: API.Module[] } | undefined) {
  const { currentUser } = initialState ?? {};


  let accessAble: AccessAble = new AccessAble()

  canAccessable(accessAble, initialState?.modules)

  console.log(accessAble)
  return accessAble
}

function canAccessable(accessAble: AccessAble, modules?: API.Module[]) {

  modules?.forEach(mod => {
    if (mod.id === 'home') {
      accessAble.canHome = true
      accessAble.homeActions=mod.actions
    }
    else if (mod.id === 'permission') {
      accessAble.canPermission = true
      accessAble.permissionActions=mod.actions
    }
    else if (mod.id === 'module') {
      accessAble.canModule = true;
      accessAble.moduleActions=mod.actions
    }
    else if (mod.id === 'role') {
      accessAble.canRole = true;
      accessAble.roleActions=mod.actions
    }
    else if (mod.id === 'corp') {
      accessAble.canCorp = true
      accessAble.corpActions=mod.actions
    }
    else if (mod.id === 'account') {
      accessAble.canAccount = true
      accessAble.accountActions=mod.actions
    }
    else if (mod.id === 'options') {
      accessAble.canOptions = true
      accessAble.optionsActions=mod.actions
    }


    canAccessable(accessAble, mod.children)
  })


  return accessAble
}


export function canAction(mod: API.Module, action: string) {
  if (!mod.actions) {
    return false
  }
  if (!mod.actions.find(a => a == action)) {
    return false;
  }
  return true
}


class AccessAble {
  canAdmin: boolean = false
  adminActions?:string[]
  canAdminAction=(action:string)=>{
    return this.adminActions?.find(a=>a===action)!==undefined
  }

  canHome: boolean = false
  homeActions?:string[]
  canHomeAction=(action:string)=>{
    return this.homeActions?.find(a=>a===action)!==undefined
  }

  canPermission: boolean = false
  permissionActions?:string[]
  canPermissionAction=(action:string)=>{
    return this.permissionActions?.find(a=>a===action)!==undefined
  }
  
  canModule: boolean = false
  moduleActions?:string[]
  canModuleAction=(action:string)=>{
    return this.moduleActions?.find(a=>a===action)!==undefined
  }

  canRole: boolean = false
  roleActions?:string[]
  canRoleAction=(action:string)=>{
    return this.roleActions?.find(a=>a===action)!==undefined
  }

  canCorp: boolean = false
  corpActions?:string[]
  canCorpAction=(action:string)=>{
    return this.corpActions?.find(a=>a===action)!==undefined
  }

  canAccount: boolean = false
  accountActions?:string[]
  canAccountAction=(action:string)=>{
    return this.accountActions?.find(a=>a===action)!==undefined
  }

  canOptions: boolean = false
  optionsActions?:string[]
  canOptionsAction=(action:string)=>{
    return this.optionsActions?.find(a=>a===action)!==undefined
  }

  canAccountAndPermission = () => { return this.canAccount && this.canPermission }

}



