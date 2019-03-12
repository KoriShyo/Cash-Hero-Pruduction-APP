module.exports = [
  {
    type: 'item',
    isHeader: true,
    name: 'SYSTEM FEATURES'
  },
  {
    type: 'tree',
    icon: 'fa fa-dashboard',
    name: 'Dashboard',
    router: {
      name: 'Dashboard'
    }
  },
  {
    type: 'item',
    isHeader: true,
    name: 'SYSTEM FEATURES'
  },
  {
    type: 'tree',
    icon: 'fa fa-cube',
    name: 'Other',
    items: [
      {
        type: 'item',
        icon: 'fa fa-circle-o',
        name: 'Home',
        router: {
          name: 'Home'
        }
      },
      {
        type: 'item',
        icon: 'fa fa-circle-o',
        name: 'About',
        router: {
          name: 'About'
        }
      }
    ]
  }
]
