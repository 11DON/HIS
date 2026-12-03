// Fake data for now. Later, this comes from the API.
// A node with "children" is a collapsible group; a node without it is a leaf row.
export const serviceHierarchy = [
  {
    name: 'Physiotherapy (PT)',
    type: 'Service domain',
    open: true,
    children: [
      {
        name: 'Gross Motor – Mobility',
        type: 'Subdomain',
        open: true,
        children: [
          { name: 'Ambulation', showIcon: true, actions: ['Edit', 'Add item'] },
          {
            name: 'Stair navigation',
            type: 'Skill',
            open: true,
            children: [
              { name: 'Ascending', type: 'Goal', showIcon: true, actions: ['Edit template'] },
              { name: 'Full navigation', type: 'Goal' },
            ],
          },
        ],
      },
      {
        name: 'Gross Motor – Balance',
        open: true,
        children: [
          { name: 'Single limb stance' },
          { name: 'Dynamic balance / beam' },
        ],
      },
    ],
  },
  {
    name: 'Occupational therapy',
    open: true,
    children: [
      {
        name: 'Fine motor skills',
        open: true,
        children: [
          { name: 'Pincer grasp' },
          { name: 'Bilateral coordination' },
        ],
      },
      {
        name: 'Visual motor integration',
        open: true,
        children: [
          { name: 'Scissor skills' },
          { name: 'Handwriting / pre-writing shapes' },
        ],
      },
    ],
  },
  { name: 'Speech-language pathology', children: [] },
  { name: 'Special educational therapy', children: [] },
]