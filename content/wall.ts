/** Where a picture hangs: left, top and width as percentages of the wall's width, then its tilt in degrees. */
type Spot = [left: number, top: number, width: number, tilt: number];

export type Picture = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Shown under the picture when it is opened, linking to the source. */
  credit: string;
  href: string;
  wide: Spot;
  phone: Spot;
};

/** The Wall. Later pictures hang over earlier ones. These are placeholders, all free to reuse. */
export const pictures: Picture[] = [
  {
    src: "/wall/galaxies.webp", width: 1000, height: 872,
    alt: "Thousands of small galaxies scattered across black space",
    credit: "Hubble eXtreme Deep Field, NASA", href: "http://hubblesite.org/newscenter/archive/releases/2012/37/image/a/",
    wide: [65, 1, 33, 1.8], phone: [38, 52, 61, 2],
  },
  {
    src: "/wall/rocket.webp", width: 640, height: 427,
    alt: "A white rocket on its launch pad at dusk",
    credit: "Falcon 9 on the pad, SpaceX", href: "https://www.flickr.com/photos/spacexphotos/16511594820/in/photostream/",
    wide: [1, 20, 29, -2.6], phone: [1, 26, 62, -2.6],
  },
  {
    src: "/wall/larvae.webp", width: 1075, height: 1100,
    alt: "Four drawings of an eel growing from a flat leaf-shaped larva to a thin young eel",
    credit: "Eel larvae, from Naturen, 1897", href: "https://commons.wikimedia.org/wiki/File:Anguilla_anguilla_leptocephalus_larva_-_Image_from_page_50_of_%22Naturen;_illustreret_maanedsskrift_for_populaer_naturvidenskab%22_(1897).jpg",
    wide: [44, 17, 23, -1.4], phone: [2, 66, 47, -2],
  },
  {
    src: "/wall/cameraman.webp", width: 378, height: 472,
    alt: "Black and white photograph of a man in a dark coat looking through a camera on a tripod",
    credit: "Cameraman, by Lav Varshney", href: "https://scikit-image.org/docs/stable/api/skimage.data.html#skimage.data.camera",
    wide: [28, 25, 18, 2.4], phone: [50, 103, 46, 2.4],
  },
  {
    src: "/wall/retina.webp", width: 1100, height: 1100,
    alt: "The inside of an eye: a glowing orange disc crossed by red blood vessels",
    credit: "Retina of a left eye, by Mikael Häggström", href: "https://commons.wikimedia.org/wiki/File:Fundus_photograph_of_normal_left_eye.jpg",
    wide: [80, 27, 19, -2.5], phone: [3, 112, 44, -3],
  },
  {
    src: "/wall/cat.webp", width: 451, height: 300,
    alt: "Close-up of a tabby cat with green eyes",
    credit: "Chelsea, by Stefan van der Walt", href: "https://scikit-image.org/docs/stable/api/skimage.data.html#skimage.data.chelsea",
    wide: [6, 38, 25, 2], phone: [2, 157, 59, 1.6],
  },
  {
    src: "/wall/coins.webp", width: 372, height: 296,
    alt: "Four rows of ancient coins on a dark board",
    credit: "Greek coins, Brooklyn Museum", href: "https://www.brooklynmuseum.org/opencollection/archives/image/51611",
    wide: [41, 42, 21, -2.4], phone: [46, 191, 51, -2.2],
  },
  {
    src: "/wall/coffee.webp", width: 400, height: 400,
    alt: "An espresso in a red cup and saucer on a wooden table",
    credit: "Espresso, by Rachel Michetti", href: "https://scikit-image.org/docs/stable/api/skimage.data.html#skimage.data.coffee",
    wide: [63, 32, 19, 3.2], phone: [4, 198, 43, 3],
  },
];
