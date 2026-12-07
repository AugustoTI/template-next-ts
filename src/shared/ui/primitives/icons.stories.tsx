import { type Meta, type StoryObj } from '@storybook/nextjs-vite'

import { Icons } from './icons'

const meta = {
  title: 'UI/Icons',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Catálogo central de ícones (Lucide via `react-icons/lu`). Use sempre `Icons.<Nome>` em vez de importar de `react-icons` diretamente, para manter um conjunto único no app. Para adicionar um ícone novo, registre-o em `icons.tsx`.',
      },
    },
  },
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

export const Catalog: Story = {
  name: 'Catálogo',
  render: () => (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] gap-2">
      {Object.entries(Icons).map(([name, Icon]) => (
        <div
          key={name}
          className="flex flex-col items-center gap-2 border p-3 text-xs text-muted-foreground"
        >
          <Icon className="size-5 text-foreground" />
          <code>{name}</code>
        </div>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  name: 'Tamanhos',
  render: () => (
    <div className="flex items-end gap-4">
      <Icons.Stethoscope className="size-3" />
      <Icons.Stethoscope className="size-4" />
      <Icons.Stethoscope className="size-5" />
      <Icons.Stethoscope className="size-6" />
      <Icons.Stethoscope className="size-8" />
    </div>
  ),
}

export const Colors: Story = {
  name: 'Cores',
  render: () => (
    <div className="flex items-center gap-4">
      <Icons.Info className="size-5 text-foreground" />
      <Icons.CircleCheck className="size-5 text-primary" />
      <Icons.TriangleAlert className="size-5 text-muted-foreground" />
      <Icons.CircleAlert className="size-5 text-destructive" />
    </div>
  ),
}
