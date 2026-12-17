import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  ArrowLeftIcon,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CopyIcon,
  EyeIcon,
  EyeOffIcon,
  InfoIcon,
  MinusIcon,
  MoreVerticalIcon,
  SearchIcon,
  XIcon,
} from "./icons";

const ICONS = {
  ArrowLeftIcon,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CopyIcon,
  EyeIcon,
  EyeOffIcon,
  InfoIcon,
  MinusIcon,
  MoreVerticalIcon,
  SearchIcon,
  XIcon,
};

const meta = {
  title: "Primitives/Icons",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Feather, and only Feather: 24 grid, 2 px stroke, round caps and joins. Decorative " +
          "(`aria-hidden`) unless given an `aria-label`. `size` scales the stroke with the drawing.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Gallery: Story = {
  render: () => (
    <ul className="flex flex-wrap gap-6 p-4">
      {Object.entries(ICONS).map(([name, Icon]) => (
        <li key={name} className="flex w-32 flex-col items-center gap-2 text-sm">
          <Icon size={32} />
          <span className="text-muted-foreground">{name}</span>
        </li>
      ))}
    </ul>
  ),
};
