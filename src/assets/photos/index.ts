// One photo per slot. To swap a photo, replace the file (or change the import)
// and update its alt text here. Every photo below is a TEMPORARY, UNLICENSED
// stand-in: replace all of them before the site is ever public.
import interior from './interior.png';
import exterior from './exterior.png';
import meatballSub from './meatball-sub.jpg';
import panini from './panini.jpg';
import beerBreadSandwich from './beer-bread-sandwich.jpg';
import smoothieBagel from './smoothie-bagel.png';
import logo from './logo.jpg';

export const photos = {
  logo: { src: logo, alt: 'Back Door Meats home' },
  hero: {
    src: interior,
    alt: 'Inside Back Door Meats: white brick walls, pendant lights, wooden tables and the bakery counter',
  },
  exterior: {
    src: exterior,
    alt: 'The white barn-style Back Door Meats building with its sign and wooden doors',
  },
  menu: [
    { src: meatballSub, alt: 'A meatball sub cut in half, wrapped in paper' },
    { src: panini, alt: 'A pressed sandwich beside a cup of cucumber salad' },
    { src: beerBreadSandwich, alt: 'A sandwich on a toasted bun with chips, in front of boxes of beer bread mix' },
    { src: smoothieBagel, alt: 'An iced matcha and a split bagel on a wooden tray' },
  ],
  insideDrink: {
    src: smoothieBagel,
    alt: 'An iced matcha and a bagel on a wooden tray by the window',
  },
  // Not yet photographed: these render as labeled placeholder boxes.
  insideFriends: null,
  insideWork: null,
};
