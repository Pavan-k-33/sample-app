// Types
import { Category, Product, ProductColor } from '@app-types/product';

// Temporary local data until the api is ready
const image = (bg: string, fg: string, label: string) =>
  `https://placehold.co/600x600/${bg}/${fg}.png?text=${encodeURIComponent(label)}`;

const color = (id: string, name: string, hex: string, fg: string, label: string): ProductColor => ({
  id,
  name,
  hex,
  image: image(hex.slice(1).toLowerCase(), fg, label),
});

const tee = {
  red: color('red', 'Red', '#D62B2B', 'ffffff', 'Tiger Tee\nRed'),
  black: color('black', 'Black', '#222222', 'ffffff', 'Tiger Tee\nBlack'),
  lightBlue: color('light-blue', 'Light Blue', '#BCD3D3', '333333', 'Tiger Tee\nLight Blue'),
  white: color('white', 'White', '#FFFFFF', '333333', 'Tiger Tee\nWhite'),
  green: color('green', 'Green', '#0B4F47', 'ffffff', 'Tiger Tee\nGreen'),
  grey: color('grey', 'Grey', '#B7B3BA', '333333', 'Tiger Tee\nGrey'),
};

const teeDescription =
  'Opt for a bold look with this T-shirt. With its iconic Tiger print on the chest, it is sure to turn heads. Pair it with jogging trousers and sneakers for a casual sportswear look.';
const teeHighlights = ['Short-sleeved T-shirt.', 'Round neck.', 'Tiger embroidered on the chest.'];

const product = (
  id: string,
  title: string,
  price: number,
  category: Category,
  thumbnail: string,
  details: Pick<Product, 'sizes' | 'colors' | 'description' | 'highlights' | 'relatedProductIds'>,
): Product => ({ id, title, price, currency: 'AED', category, thumbnail, ...details });

export const products: Product[] = [
  product('tiger-medium-red', 'Tiger Medium Red', 250, 'men', tee.red.image, {
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [tee.red, tee.black, tee.lightBlue, tee.white, tee.green],
    description: teeDescription,
    highlights: teeHighlights,
    relatedProductIds: ['tiger-medium-green', 'tiger-light-blue', 'tiger-medium-black', 'tiger-classic-grey'],
  }),
  product('tiger-medium-green', 'Tiger Medium Green', 250, 'men', tee.green.image, {
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [tee.green, tee.black, tee.white],
    description: teeDescription,
    highlights: teeHighlights,
    relatedProductIds: ['tiger-medium-red', 'tiger-light-blue', 'tiger-medium-black', 'tiger-classic-grey'],
  }),
  product('tiger-light-blue', 'Tiger Light Blue', 230, 'women', tee.lightBlue.image, {
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [tee.lightBlue, tee.white, tee.grey],
    description: teeDescription,
    highlights: teeHighlights,
    relatedProductIds: ['tiger-medium-red', 'tiger-medium-green', 'tiger-medium-black', 'tiger-classic-grey'],
  }),
  product('tiger-medium-black', 'Tiger Medium Black', 250, 'men', tee.black.image, {
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [tee.black, tee.red, tee.green],
    description: teeDescription,
    highlights: teeHighlights,
    relatedProductIds: ['tiger-medium-red', 'tiger-medium-green', 'tiger-light-blue', 'tiger-classic-grey'],
  }),
  product('tiger-classic-grey', 'Tiger Classic Grey', 230, 'women', tee.grey.image, {
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [tee.grey, tee.black, tee.lightBlue],
    description: teeDescription,
    highlights: teeHighlights,
    relatedProductIds: ['tiger-medium-red', 'tiger-medium-green', 'tiger-light-blue', 'tiger-medium-black'],
  }),
  product('kids-tiger-tee', 'Kids Tiger Tee', 140, 'kids', image('f4c542', '333333', 'Kids Tee'), {
    sizes: ['4Y', '6Y', '8Y', '10Y'],
    colors: [
      color('yellow', 'Yellow', '#F4C542', '333333', 'Kids Tee\nYellow'),
      color('white', 'White', '#FFFFFF', '333333', 'Kids Tee\nWhite'),
    ],
    description: 'Soft cotton tee for kids with a playful tiger print on the front.',
    highlights: ['100% cotton.', 'Round neck.', 'Machine washable.'],
    relatedProductIds: ['tiger-medium-red', 'tiger-light-blue', 'tiger-cap'],
  }),
  product('tiger-runner', 'Tiger Runner Sneakers', 520, 'ftw', image('e9e9e9', '333333', 'Sneakers'), {
    sizes: ['40', '41', '42', '43', '44'],
    colors: [
      color('white', 'White', '#E9E9E9', '333333', 'Sneakers\nWhite'),
      color('black', 'Black', '#222222', 'ffffff', 'Sneakers\nBlack'),
    ],
    description: 'Lightweight running sneakers with a cushioned sole and tiger logo on the side.',
    highlights: ['Mesh upper.', 'Rubber sole.', 'Lace-up fastening.'],
    relatedProductIds: ['tiger-medium-red', 'tiger-medium-black', 'tiger-cap'],
  }),
  product('tiger-cap', 'Tiger Cap', 160, 'accessories', image('2d2d2d', 'ffffff', 'Cap'), {
    sizes: ['One Size'],
    colors: [
      color('black', 'Black', '#2D2D2D', 'ffffff', 'Cap\nBlack'),
      color('red', 'Red', '#D62B2B', 'ffffff', 'Cap\nRed'),
    ],
    description: 'Cotton baseball cap with an embroidered tiger on the front.',
    highlights: ['Adjustable strap.', '100% cotton.'],
    relatedProductIds: ['tiger-medium-red', 'tiger-medium-black', 'tiger-runner'],
  }),
];

export const DEFAULT_PRODUCT_ID = 'tiger-medium-red';
