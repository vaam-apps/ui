# Pitfalls: styling

## A button or field doesn't animate between states

Almost always a radius animating from `rounded-full`, which is
`calc(infinity * 1px)`: a transition between infinity and a finite radius holds
round, overshoots and snaps. Rest at a finite length (half the height, or `50%`
on a square). The other cause: two `transition-*` utilities on one element
clobber each other, so write one `[transition-property:...]` list.

## My class didn't apply to a component

1. **Use `cn()`.** Concatenation puts your class in a string `tailwind-merge`
   resolves, and it once deleted `btn-circle` by conflating shape with size.
2. **daisyUI emits into nested cascade layers**, and an *unlayered* Tailwind
   utility outranks a sublayer. That is why a daisyUI class like `.btn-circle`
   can seem not to apply.

## Text over an `InstrumentPanel` or glowing card is hard to read

`text-subtle-foreground` is banned on an `InstrumentPanel`: on the clover it is
4.05:1 dark and 4.28:1 light, under the 4.5:1 AA bar, while
`text-muted-foreground` holds 5.95:1 and 4.71:1. On the bare container subtle
passes, so it looks fine until a caption reaches the corner. The panel already
steps its caption up; don't push it back. The same applies to `.aurora-mesh`.

More: `references/pitfalls-styling-2.md`.
