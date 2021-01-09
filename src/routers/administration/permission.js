import Permissions from "../../permissions"

export const permissionRouters = {
  path: 'permission',
  component: () => import('@/views/administration/permission/Index'),
  redirect: 'permission',
  meta: {
    permissions: [Permissions.backend.setting.permission.manage]
  },
  children: [
    {
      path: '',
      name: 'list-permission',
      component: () => import('@/views/administration/permission/List'),
      meta: {
        permissions: [Permissions.backend.setting.permission.list],
        breadcrumb: [
          {
            name_en: 'Settings',
            name_km: 'ការកំណត់'
          },
          {
            name_en: 'Permission',
            name_km: 'សិទ្ធិ'
          }
        ]
      }
    }
  ]
}
