# Choose a hue

Eight hues. The first three are all "not finished" and are not
interchangeable: they answer *who has it*.

| Hue         | Meaning                                       | Example                     |
| ----------- | --------------------------------------------- | --------------------------- |
| `neutral`   | Not finished, nothing is happening            | `pending`: nobody claimed   |
| `progress`  | Not finished, **this** system is working      | `charging`                  |
| `parked`    | Not finished, somebody **outside** holds it   | `authorising`: payer's bank |
| `success`   | Over, it worked                               | `paid`                      |
| `danger`    | Over, it did not work                         | `failed`                    |
| `expired`   | Over, a window closed, nobody decided         | `lapsed`                    |
| `warning`   | Recoverable, needs a human                    | `stalled`                   |
| `uncertain` | Outcome unknown and will not be learned       | `unknown`: no ack arrived   |

- **`warning` vs `uncertain`**: a person can act on `warning` and it
  helps. `uncertain` may have nothing to do and nothing to learn.
- **`neutral` vs `expired`**: both say nothing is happening. Only
  `expired` says a window closed. They are the closest pair chromatically.
- **`parked`** gets missed. Time does not advance it, only someone
  else's decision. `neutral` would be unfindable in 1,000 rows;
  `uncertain` would make healthy rows look like problems.
- There is no `info` hue: see [what is deliberate](deliberate.md).
