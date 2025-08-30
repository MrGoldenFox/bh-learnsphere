import { api } from './api'
export async function getMe(){ try { return await api('/me/profile') } catch { return null } }
export function isRole(me, role){ return me && me.role === role }
