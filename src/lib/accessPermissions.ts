export type PermissionKey = 'atas' | 'news' | 'photos' | 'calendars' | 'publications' | 'projects' | 'reports' | 'regulations' | 'history' | 'tcc' | 'laboratories' | 'equipment' | 'repository' | 'reservations' | 'people' | 'access'
type PermissionItem = readonly [PermissionKey, string, string]
export const permissionGroups: ReadonlyArray<{ label: string; items: ReadonlyArray<PermissionItem> }> = [
  { label: 'Conteúdo do site', items: [
    ['atas', 'Atas', '/atas'], ['news', 'Notícias', '/adm/coordenacao/dashboard'],
    ['photos', 'Fotos e álbuns', '/Photos'], ['calendars', 'Calendários', '/recipes/calendars'],
    ['publications', 'Publicações', '/production'], ['projects', 'Projetos', '/research-projects'],
    ['reports', 'Relatórios de produtividade', '/productivity-reports'],
    ['regulations', 'Normas', '/Regulations'], ['history', 'História', '/history'], ['tcc', 'TCCs', '/tcc-geofisica'],
  ] },
  { label: 'Laboratórios', items: [
    ['laboratories', 'Dados dos laboratórios', '/adm/coordenacao/laboratorios'],
    ['equipment', 'Equipamentos', '/adm/coordenacao/equipamentos-labs'],
    ['repository', 'Repositório LAIGA', '/labs/laiga/repositorio'],
  ] },
  { label: 'Administração', items: [
    ['reservations', 'Reservas e solicitações', '/adm/coordenacao/reservas'],
    ['people', 'Pesquisadores e usuários', '/adm/coordenacao/usuarios'],
    ['access', 'Administrar acessos', '/adm/acessos'],
  ] },
]

export type Permissions = Partial<Record<PermissionKey, boolean>>
export function hasAnyPermission(permissions: Permissions) {
  return Object.values(permissions).some(value => value === true)
}
export function mayChangePermission(caller: Permissions, callerId: string, targetId: string | null, key: PermissionKey, allowed: boolean) {
  return caller.access === true && targetId !== null && !(key === 'access' && targetId === callerId && !allowed)
}