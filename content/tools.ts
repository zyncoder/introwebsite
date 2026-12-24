export type Tool = {
  /** What you type at the prompt to open it. */
  command: string;
  name: string;
  href: string;
  line: string;
  /** ASCII preview, up to 40 characters wide and 17 lines tall. */
  art: string;
};

/** In order, as listed on the home page. */
export const tools: Tool[] = [
  {
    command: "drinkif",
    name: "Drink If",
    href: "https://drinkif.rajeevroyuni.workers.dev/",
    line: "A party card game on one phone. Draw a card, drink if it’s true.",
    art: String.raw`

.--------------------.
| 1                  |--.
|                    |  |--.
|      DRINK IF      |  |  |
|                    |  |  |
|                    |  |  |   o  .
|    you've ever     |  |  |    .  o
|  locked yourself   |  |  |  .-----.
|  out of your home  |  |  |  |~~~~~|-.
|                    |  |  |  | : : | |
|                    |  |  |  | : : | |
|                    |  |  |  | : : |-'
|                  1 |  |  |  '-----'
'--------------------'  |  |
   '--------------------'  |
      '--------------------'`,
  },
  {
    command: "freecatmock",
    name: "Free CAT Mock",
    href: "https://freecatmock.rajeevroyuni.workers.dev/",
    line: "Past CAT papers as timed mock tests, with official answer keys. No login.",
    art: String.raw`

            /\_______/\
           /   o   o   \
          (  ==  ^  ==  )
           \    ---    /
.-------(,,,)---------(,,,)------------.
| VARC   1 of 26        -1 if wrong    |
|--------------------------------------|
| Which set of keywords below most     |
| closely captures the arguments of    |
| the passage?                         |
|                                      |
| ( ) Scholars, Social Analysis...     |
| ( ) Imagery, Visual Practices...     |
| ( ) Visual Culture, Aesthetic...     |
| ( ) Visual Construction of...        |
'--------------------------------------'`,
  },
];
