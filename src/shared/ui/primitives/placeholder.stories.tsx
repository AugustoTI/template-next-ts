import { type Meta, type StoryObj } from '@storybook/nextjs-vite'

import { PlaceholderContainer, PlaceholderPattern } from './placeholder'

const meta = {
  title: 'UI/Placeholder',
  component: PlaceholderContainer,
  subcomponents: { PlaceholderPattern },
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Área hachurada usada para reservar espaço de conteúdo ainda não implementado. `PlaceholderContainer` define o fundo e o recorte; `PlaceholderPattern` desenha o padrão diagonal em SVG ocupando todo o contêiner.',
      },
    },
  },
  args: {
    className: 'h-48 w-96 rounded-xl border',
  },
} satisfies Meta<typeof PlaceholderContainer>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: args => (
    <PlaceholderContainer {...args}>
      <PlaceholderPattern className="opacity-20" />
    </PlaceholderContainer>
  ),
}

export const Grid: Story = {
  name: 'Grade',
  render: () => (
    <div className="grid w-160 grid-cols-3 gap-4">
      {Array.from({ length: 3 }, (_, index) => (
        <PlaceholderContainer key={index} className="aspect-video rounded-xl border">
          <PlaceholderPattern className="opacity-20" />
        </PlaceholderContainer>
      ))}
      <PlaceholderContainer className="col-span-3 h-48 rounded-xl border">
        <PlaceholderPattern className="opacity-20" />
      </PlaceholderContainer>
    </div>
  ),
}
