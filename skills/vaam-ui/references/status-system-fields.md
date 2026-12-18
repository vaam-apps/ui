# Status fields

| Field        | Controls                                                    |
| ------------ | ----------------------------------------------------------- |
| `hue`        | Colour from a closed set of eight: what kind of state       |
| `attention`  | `quiet` or `loud`: whether the row pulls the eye            |
| `filled`     | Solid silhouette: "is it over?" in greyscale                |
| `silhouette` | `circle`, `diamond` or `square`                             |
| `mark`       | Interior glyph                                              |
| `label`      | Human name, sentence case, never the raw enum literal       |
| `tooltip`    | One or two sentences: what it means, what happens next      |
| `family`     | `in-flight`, `unresolved` or `terminal`; nothing renders it |

`StatusHue` is exactly: `neutral`, `progress`, `success`, `warning`, `danger`,
`uncertain`, `expired`, `parked`. There is no ninth, and a colour outside the set
is what this system exists to prevent.

Use `progress` for "running, outcome not yet known", where a machine spends most
of its time. `neutral` there makes "still moving" and "over, nothing to say"
share a colour.

## Choosing `attention`

`loud` paints a tint and a border; `quiet` is a glyph and a label. **Most states
are quiet.** Reserve loud for states a person must act on: forty rows with six
loud read instantly, forty loud read as noise.
