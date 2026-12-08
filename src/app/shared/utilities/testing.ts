import { TokenInterface } from '../../core/auth/models/token-interface';
import { Cart } from '../../features/cart/models/Cart.interface';
import { categoriesInterface } from '../../features/categories/models/categories-interface';
import { OrdersInterface } from '../../features/orders/models/orders-interface';
import { productsInterface } from '../../features/products/models/products-interface';
import { SpecifiedProduct } from '../../features/products/models/specified-product';
import { LoggedUserOrdersInterface } from '../../features/profile/models/logged-user-orders-interface';
import { UserAddressInterface } from '../../features/profile/models/user-address-interface';
import { ReviewsInterface } from '../../features/reviews/models/Reviews.interface';

export let MOCK_TOKEN =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5ZGJiN2M5NjYxNDEyNTE3MjllZmVjNCIsIm5hbWUiOiJCb3NoIiwicm9sZSI6InVzZXIiLCJpYXQiOjE3ODA4NjczMTMsImV4cCI6MTc4ODY0MzMxM30.dC9FtpV8Uw8ecBQ2lGPF2bmI3bk_vvHhuOe27L-PpP4';
export let MOCK_RETURN_VALUE_TOKEN: TokenInterface = {
  completed: true,
  id: '69dbb7c966141251729efec4',
  name: 'Bosh',
  userId: 2,
};
export let MOCK_GET_LOGGED_USER_ORDERS: OrdersInterface = {
  __v: 1,
  _id: 'awdwad',
  cartItems: [
    {
      _id: 'dawdaw',
      count: 2,
      price: 22,
      product: 'adw',
    },
  ],
  createdAt: '4454545454',
  id: 2,
  isDelivered: false,
  isPaid: false,
  paymentMethodType: 'cash',
  shippingAddress: {
    city: 'adaw',
    details: 'awdwad',
    phone: '01201493556',
  },
  shippingPrice: 555,
  taxPrice: 554,
  totalOrderPrice: 1000,
  updatedAt: '2555555',
  user: 'wadawd',
};
export let MOCK_CART: Cart = {
  cartId: '6a1339b3fc33d800120f1efa',
  data: {
    cartOwner: '69dbb7c966141251729efec4',
    createdAt: '2026-05-24T17:47:31.289Z',
    totalCartPrice: 149,
    updatedAt: '2026-05-24T17:47:31.327Z',
    products: [
      {
        count: 1,
        _id: '6a1339b3fc33d800120f1efb',
        product: {
          subcategory: [
            {
              _id: '6407f1bcb575d3b90bf95797',
              name: "Women's Clothing",
              slug: "women's-clothing",
              category: '6439d58a0049ad0b52b9003f',
            },
          ],
          _id: '6428eb43dc1175abc65ca0b3',
          title: 'Woman Shawl',
          quantity: 220,
          imageCover:
            'https://ecommerce.routemisr.com/Route-Academy-products/1680403266739-cover.jpeg',
          category: {
            _id: '6439d58a0049ad0b52b9003f',
            name: "Women's Fashion",
            slug: "women's-fashion",
            image: 'https://ecommerce.routemisr.com/Route-Academy-categories/1681511818071.jpeg',
          },
          brand: {
            _id: '64089bbe24b25627a253158b',
            name: 'DeFacto',
            slug: 'defacto',
            image: 'https://ecommerce.routemisr.com/Route-Academy-brands/1678285758109.png',
          },
          ratingsAverage: 3.7,
          id: '6428eb43dc1175abc65ca0b3',
          slug: 'awdwa',
        },
        price: 149,
      },
    ],
  },
  message: 'success',
  numOfCartItems: 1,
  status: 'good',
};
export let MOCK_CART_EMPTY: Cart = {
  cartId: '6a1339b3fc33d800120f1efa',
  data: {
    cartOwner: '69dbb7c966141251729efec4',
    createdAt: '2026-05-24T17:47:31.289Z',
    totalCartPrice: 0,
    updatedAt: '2026-05-24T17:47:31.327Z',
    products: [],
  },
  message: 'success',
  numOfCartItems: 0,
  status: 'good',
};
export let MOCK_CART_UPDATE: Cart = {
  cartId: '6a1339b3fc33d800120f1efa',
  data: {
    cartOwner: '69dbb7c966141251729efec4',
    createdAt: '2026-05-24T17:47:31.289Z',
    totalCartPrice: 149,
    updatedAt: '2026-05-24T17:47:31.327Z',
    products: [
      {
        count: 2,
        _id: '6a1339b3fc33d800120f1efb',
        product: {
          subcategory: [
            {
              _id: '6407f1bcb575d3b90bf95797',
              name: "Women's Clothing",
              slug: "women's-clothing",
              category: '6439d58a0049ad0b52b9003f',
            },
          ],
          _id: '6428eb43dc1175abc65ca0b3',
          title: 'Woman Shawl',
          quantity: 220,
          imageCover:
            'https://ecommerce.routemisr.com/Route-Academy-products/1680403266739-cover.jpeg',
          category: {
            _id: '6439d58a0049ad0b52b9003f',
            name: "Women's Fashion",
            slug: "women's-fashion",
            image: 'https://ecommerce.routemisr.com/Route-Academy-categories/1681511818071.jpeg',
          },
          brand: {
            _id: '64089bbe24b25627a253158b',
            name: 'DeFacto',
            slug: 'defacto',
            image: 'https://ecommerce.routemisr.com/Route-Academy-brands/1678285758109.png',
          },
          ratingsAverage: 3.7,
          id: '6428eb43dc1175abc65ca0b3',
          slug: 'awdwa',
        },
        price: 149,
      },
    ],
  },
  message: 'success',
  numOfCartItems: 1,
  status: 'good',
};
export let MOCK_PRODS: productsInterface[] = [
  {
    _id: 'awdawd',
    brand: { _id: 'dawd', image: 'awdwad', name: 'dad', slug: 'daw' },
    category: { _id: 'awdawd', image: 'dadaw', name: 'dawda', slug: 'adaw' },
    createdAt: 'awdawd',
    description: 'adawd',
    id: 'awdawd',
    imageCover: 'awdaw',
    images: ['awdawd'],
    price: 255,
    quantity: 5,
    ratingsAverage: 5,
    ratingsQuantity: 5,
    slug: 'awdad',
    sold: 2555,
    subcategory: [{ _id: 'dawa', category: 'awd', name: 'dad', slug: 'dawd' }],
    title: 'adaw',
    updatedAt: 'awdaw',
  },
  {
    _id: 'ta7n',
    brand: { _id: 'dawd', image: 'awdwad', name: 'dad', slug: 'daw' },
    category: { _id: 'awdawd', image: 'dadaw', name: 'dawda', slug: 'adaw' },
    createdAt: 'awdawd',
    description: 'adawd',
    id: 'ta7n',
    imageCover: 'awdaw',
    images: ['awdawd'],
    price: 255,
    quantity: 5,
    ratingsAverage: 5,
    ratingsQuantity: 5,
    slug: 'awdad',
    sold: 2555,
    subcategory: [{ _id: 'dawa', category: 'awd', name: 'dad', slug: 'dawd' }],
    title: 'adaw',
    updatedAt: 'awdaw',
  },
];
export const MOCK_PRODS_AFTER_DELETE: productsInterface[] = [
  {
    _id: 'ta7n',
    brand: { _id: 'dawd', image: 'awdwad', name: 'dad', slug: 'daw' },
    category: { _id: 'awdawd', image: 'dadaw', name: 'dawda', slug: 'adaw' },
    createdAt: 'awdawd',
    description: 'adawd',
    id: 'ta7n',
    imageCover: 'awdaw',
    images: ['awdawd'],
    price: 255,
    quantity: 5,
    ratingsAverage: 5,
    ratingsQuantity: 5,
    slug: 'awdad',
    sold: 2555,
    subcategory: [{ _id: 'dawa', category: 'awd', name: 'dad', slug: 'dawd' }],
    title: 'adaw',
    updatedAt: 'awdaw',
  },
];

export let MOCK_SPECIFIC_PRODUCT: SpecifiedProduct = {
  __v: 2,
  _id: '6428ebc6dc1175abc65ca0b9',
  brand: {
    _id: '64089bbe24b25627a253158b',
    image: 'https://ecommerce.routemisr.com/Route-Academy-brands/1678285758109.png',
    name: 'DeFacto',
    slug: 'defacto',
  },
  category: {
    _id: '6439d58a0049ad0b52b9003f',
    image: 'https://ecommerce.routemisr.com/Route-Academy-categories/1681511818071.jpeg',
    name: 'Women Fashion',
    slug: 'women fashion',
  },
  createdAt: '2023-04-02T02:43:18.400Z',
  description: 'Material\tPolyester Blend\nColour Name\tMulticolour\nDepartment\tWomen',
  id: '6428ebc6dc1175abc65ca0b9',
  imageCover: 'https://ecommerce.routemisr.com/Route-Academy-products/1680403397402-cover.jpeg',
  images: [
    'https://ecommerce.routemisr.com/Route-Academy-products/1680403397482-1.jpeg',
    'https://ecommerce.routemisr.com/Route-Academy-products/1680403397482-2.jpeg',
    'https://ecommerce.routemisr.com/Route-Academy-products/1680403397482-3.jpeg',
  ],
  price: 149,
  quantity: 220,
  ratingsAverage: 3.8,
  ratingsQuantity: 23,
  reviews: [
    {
      __v: 2,
      _id: '69d6116aafcdbd15b69febcf',
      createdAt: '2026-04-08T08:27:22.783Z',
      updatedAt: '2026-04-08T08:27:22.783Z',
      product: '6428ebc6dc1175abc65ca0b9',
      rating: 3,
      review: 'fr',
      user: {
        _id: '69cf48887d358ce90f3dd519',
        name: 'Incididunt reprehend',
      },
    },
  ],
  slug: 'woman shawl',
  sold: 255,
  subcategory: [
    {
      _id: '6407f1bcb575d3b90bf95797',
      category: '6439d58a0049ad0b52b9003f',
      name: 'Women Clothing',
      slug: 'women clothing',
    },
  ],
  title: 'Woman Shawl',
  updatedAt: '2026-06-09T14:17:49.395Z',
};
export let MOCK_ADDRESSES: UserAddressInterface[] = [
  {
    _id: '6a107573289c9500125a103c',
    city: 'Cairo',
    details: 'Cairo, Egypt',
    name: 'Beshoy',
    phone: '01201493556',
  },
];
export let MOCK_NEW_ADDRESSES: UserAddressInterface[] = [
  ...MOCK_ADDRESSES,
  {
    _id: '6a107573289c9500125a103c',
    city: 'HORUS',
    details: 'COPTIC, Egypto',
    name: 'Beshoy COPTIC ORTHDOX',
    phone: '01201493556',
  },
];
export let MOCK_LOGGED_USER_ORDERS: LoggedUserOrdersInterface[] = [
  {
    shippingAddress: {
      details: '123 Main St',
      phone: '01201493556',
      city: 'Cairo',
      postalCode: '12345',
    },
    taxPrice: 10,
    shippingPrice: 20,
    totalOrderPrice: 230,
    paymentMethodType: 'cash',
    isPaid: false,
    isDelivered: false,
    _id: 'order-id-1',
    user: {
      _id: 'user-id-1',
      name: 'John Doe',
      email: 'johndoe@gmail.com',
    },
    cartItems: [
      {
        count: 2,
        _id: 'cart-item-id-1',
        product: {
          subcategory: [
            {
              _id: 'subcategory-id-1',
              name: 'Mock Subcategory',
              slug: 'mock-subcategory',
              category: 'category-id-1',
            },
          ],
          ratingsQuantity: 100,
          _id: 'product-id-1',
          title: 'Mock Product',
          imageCover: 'mock-image-cover.jpg',
          category: {
            _id: 'category-id-1',
            name: 'Mock Category',
            slug: 'mock-category',
            image: 'mock-category-image.jpg',
          },
          brand: {
            _id: 'brand-id-1',
            name: 'Mock Brand',
            slug: 'mock-brand',
            image: 'mock-brand-image.jpg',
          },
          ratingsAverage: 4.5,
          id: 'product-id-1',
        },
        price: 100,
      },
    ],
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
    id: 1,
    __v: 0,
  },
];
export const MOCK_REVIEW: ReviewsInterface = {
  _id: '65f2c3a1b8e4f123456789ab',
  review:
    'Absolutely love this product! The build quality is top-notch and it arrived a day earlier than expected.',
  rating: 5,
  product: 'prod_987654321xyz',
  user: {
    _id: 'usr_01hpv234567890abcdef',
    name: 'Sarah Jenkins',
  },
  createdAt: '2026-06-15T10:30:00.000Z',
  updatedAt: '2026-06-15T14:25:00.000Z',
};
export const MOCK_CATEGORIES: categoriesInterface[] = [
  {
    _id: 'cat_789ghi012jkl',
    name: 'Home & Kitchen',
    slug: 'home-and-kitchen',
    image: 'https://example.com/images/categories/home-kitchen.png',
    createdAt: '2026-02-20T14:15:00.000Z',
    updatedAt: '2026-05-10T09:45:00.000Z',
  },
  {
    _id: 'cat_345mno678pqr',
    name: 'Fashion & Apparel',
    slug: 'fashion-and-apparel',
    image: 'https://example.com/images/categories/fashion.png',
    createdAt: '2026-03-05T10:00:00.000Z',
    updatedAt: '2026-06-18T16:30:00.000Z',
  },
];
export const MOCK_USER_REGISTERATION_FULL = {
  name: 'John Doe',
  email: 'johndoe@example.com',
  password: 'Password123!',
  rePassword: 'Password123!',
  phone: '01012345678',
};
export const MOCK_USER_SIGNIN_FULL = {
  email: 'johndoe@example.com',
  password: 'Password123!',
};
export const MOCK_USER_SIGNIN_RESPONSE = {
  message: 'success',
  user: {
    name: 'Beshoy Edwar',
    email: 'beshoyedwar23@gmail.com',
    role: 'user',
  },
  token:
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhMTFlZjllZmMzM2Q4MDAxMjBiZTVjOCIsIm5hbWUiOiJCZXNob3kgRWR3YXIiLCJyb2xlIjoidXNlciIsImlhdCI6MTc4MjMwODcyOCwiZXhwIjoxNzkwMDg0NzI4fQ.llv3_X3l8hucZtjqCG8bA9dRZQz3OSElJ3OI2GOhCcE',
};
export const MOCK_FAILED_USER_AUTH_MSG = {
  statusMsg: 'fail',
  message: 'Incorrect email or password',
};
export const MOCK_USER_REGISTERATION_NULL = {
  name: '',
  email: '',
  password: '',
  rePassword: '',
  phone: '',
};
export const MOCK_USER_REGISTERATION_FAIL = {
  message: 'fail',
  errors: {
    value: '',
    msg: 'must be at least 3 chars',
    param: 'name',
    location: 'body',
  },
};
export const MOCK_SUCCESS_TOKEN_VERIFICATION = {
  message: 'verified',
  decoded: {
    id: '6a11ef9efc33d800120be5c8',
    name: 'Beshoy Edwar',
    role: 'user',
    iat: 1782308728,
    exp: 1790084728,
  },
};
export const MOCK_FAIL_TOKEN_VERIFICATION = {
  statusMsg: 'fail',
  message: 'invalid token. Please login to get access',
};
export const MOCK_BRANDS = {
  results: 54,
  metadata: {
    currentPage: 1,
    numberOfPages: 2,
    limit: 40,
    nextPage: 2,
  },
  data: [
    {
      _id: '64089fe824b25627a25315d1',
      name: 'Canon',
      slug: 'canon',
      image: 'https://ecommerce.routemisr.com/Route-Academy-brands/1678286824747.png',
      createdAt: '2023-03-08T14:47:04.912Z',
      updatedAt: '2023-03-08T14:47:04.912Z',
    },
    {
      _id: '64089faf24b25627a25315cd',
      name: 'Dell',
      slug: 'dell',
      image: 'https://ecommerce.routemisr.com/Route-Academy-brands/1678286767914.png',
      createdAt: '2023-03-08T14:46:07.963Z',
      updatedAt: '2023-03-08T14:46:07.963Z',
    },
    {
      _id: '64089f8b24b25627a25315ca',
      name: 'Lenovo',
      slug: 'lenovo',
      image: 'https://ecommerce.routemisr.com/Route-Academy-brands/1678286730980.png',
      createdAt: '2023-03-08T14:45:31.041Z',
      updatedAt: '2023-03-08T14:45:31.041Z',
    },
    {
      _id: '64089f5824b25627a25315c7',
      name: 'SONY',
      slug: 'sony',
      image: 'https://ecommerce.routemisr.com/Route-Academy-brands/1678286680638.png',
      createdAt: '2023-03-08T14:44:40.740Z',
      updatedAt: '2023-03-08T14:44:40.740Z',
    },
    {
      _id: '64089f1c24b25627a25315c3',
      name: 'Infinix',
      slug: 'infinix',
      image: 'https://ecommerce.routemisr.com/Route-Academy-brands/1678286620402.png',
      createdAt: '2023-03-08T14:43:40.601Z',
      updatedAt: '2023-03-08T14:43:40.601Z',
    },
  ],
};
export const MOCK_CART_RECIEVED_RESPONSE = {
  status: 'success',
  message: 'Cart retrieved',
  numOfCartItems: 1,
  cartId: '6a1339b3fc33d800120f1efa',
  data: {
    _id: '6a1339b3fc33d800120f1efa',
    cartOwner: '69dbb7c966141251729efec4',
    products: [
      {
        count: 1,
        _id: '6a1339b3fc33d800120f1efb',
        product: {
          subcategory: [
            {
              _id: '6407f1bcb575d3b90bf95797',
              name: "Women's Clothing",
              slug: "women's-clothing",
              category: '6439d58a0049ad0b52b9003f',
            },
          ],
          _id: '6428eb43dc1175abc65ca0b3',
          title: 'Woman Shawl',
          slug: 'woman-shawl',
          quantity: 220,
          imageCover:
            'https://ecommerce.routemisr.com/Route-Academy-products/1680403266739-cover.jpeg',
          category: {
            _id: '6439d58a0049ad0b52b9003f',
            name: "Women's Fashion",
            slug: "women's-fashion",
            image: 'https://ecommerce.routemisr.com/Route-Academy-categories/1681511818071.jpeg',
          },
          brand: {
            _id: '64089bbe24b25627a253158b',
            name: 'DeFacto',
            slug: 'defacto',
            image: 'https://ecommerce.routemisr.com/Route-Academy-brands/1678285758109.png',
          },
          ratingsAverage: 3.8,
          id: '6428eb43dc1175abc65ca0b3',
        },
        price: 149,
      },
    ],
    createdAt: '2026-05-24T17:47:31.289Z',
    updatedAt: '2026-05-24T17:47:31.327Z',
    __v: 0,
    totalCartPrice: 149,
  },
};
export const MOCK_DECODED: TokenInterface = {
  id: '6a11ef9efc33d800120be5c8',
  name: 'Beshoy Edwar',
  completed: true,
  userId: 2,
};
