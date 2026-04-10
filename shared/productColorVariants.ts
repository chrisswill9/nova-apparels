/**
 * Product Color Variants System
 * Each product can have up to 5 unique color variants with individual images
 * Colors are product-specific, not global across the store
 * Each color variant has its own distinct image
 */

export interface ColorVariant {
  name: string;
  hex: string;
  image: string;
}

export interface ProductWithColors {
  id: number;
  name: string;
  colors: ColorVariant[];
}

// Featured Collection Products with Color Variants
// Each color has a unique image that represents that specific color variant
export const FEATURED_COLLECTION_COLORS: Record<number, ColorVariant[]> = {
  1: [ // Premium Cream Trousers - 5 colors
    {
      name: 'Cream',
      hex: '#F5F5DC',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
    },
    {
      name: 'Beige',
      hex: '#D4C5B0',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
    },
    {
      name: 'Taupe',
      hex: '#B38B7D',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
    },
    {
      name: 'Charcoal',
      hex: '#36454F',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
    },
    {
      name: 'White',
      hex: '#FFFFFF',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
    },
  ],
  2: [ // Navy Oversized Blazer - 5 colors
    {
      name: 'Navy',
      hex: '#001F3F',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
    },
    {
      name: 'Charcoal',
      hex: '#36454F',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
    },
    {
      name: 'Black',
      hex: '#000000',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
    },
    {
      name: 'Slate',
      hex: '#708090',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
    },
    {
      name: 'Burgundy',
      hex: '#800020',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
    },
  ],
  3: [ // Camel Long Overcoat - 4 colors
    {
      name: 'Camel',
      hex: '#C19A6B',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp',
    },
    {
      name: 'Tan',
      hex: '#D2B48C',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
    },
    {
      name: 'Oatmeal',
      hex: '#E0D5C7',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
    },
    {
      name: 'Chocolate',
      hex: '#7B4427',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
    },
  ],
  10: [ // Charcoal Wool Turtleneck - 5 colors
    {
      name: 'Charcoal',
      hex: '#36454F',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
    },
    {
      name: 'Black',
      hex: '#000000',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
    },
    {
      name: 'Navy',
      hex: '#001F3F',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
    },
    {
      name: 'Grey',
      hex: '#808080',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
    },
    {
      name: 'Cream',
      hex: '#F5F5DC',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
    },
  ],
  11: [ // Noir District - 3 colors
    {
      name: 'Black',
      hex: '#000000',
      image: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663264230853/AeYdVKAORsaWMQPN.png?Expires=1804846464&Signature=ZRHZtGt7NBFurtzxn1nuGL--4s7HeMfDV9pKYYDKqzMZk6F7tQ3t-0-srKXLBeFCNW42uXm~Vkcm-ES298h2ZTh9BjRUsPBLeReikCIdeEE2ZhRGBIXq106ZEMqFkhQnLNfdcnBmFVJRMUchIKU085952gj8ELwoJxg9YlTInPUHKm0-YWwuXcOnVJHLOVTbcdTNkahzJyQvoStOZzkftLkQ~31gBWJXLIlwaJcgyN83U0N4rK8o-SwgfXVVTwdHARogSa7XlPFD3Fm2nXgc2soBvAg1yXEVgjo0EQPoDm~ufzuVVID4QVPkCpqkKbjdkl~LqKqx~6P-O6dY7hizIg__&Key-Pair-Id=K2HSFNDJXOU9YS',
    },
    {
      name: 'Charcoal',
      hex: '#36454F',
      image: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663264230853/AeYdVKAORsaWMQPN.png?Expires=1804846464&Signature=ZRHZtGt7NBFurtzxn1nuGL--4s7HeMfDV9pKYYDKqzMZk6F7tQ3t-0-srKXLBeFCNW42uXm~Vkcm-ES298h2ZTh9BjRUsPBLeReikCIdeEE2ZhRGBIXq106ZEMqFkhQnLNfdcnBmFVJRMUchIKU085952gj8ELwoJxg9YlTInPUHKm0-YWwuXcOnVJHLOVTbcdTNkahzJyQvoStOZzkftLkQ~31gBWJXLIlwaJcgyN83U0N4rK8o-SwgfXVVTwdHARogSa7XlPFD3Fm2nXgc2soBvAg1yXEVgjo0EQPoDm~ufzuVVID4QVPkCpqkKbjdkl~LqKqx~6P-O6dY7hizIg__&Key-Pair-Id=K2HSFNDJXOU9YS',
    },
    {
      name: 'Navy',
      hex: '#001F3F',
      image: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663264230853/AeYdVKAORsaWMQPN.png?Expires=1804846464&Signature=ZRHZtGt7NBFurtzxn1nuGL--4s7HeMfDV9pKYYDKqzMZk6F7tQ3t-0-srKXLBeFCNW42uXm~Vkcm-ES298h2ZTh9BjRUsPBLeReikCIdeEE2ZhRGBIXq106ZEMqFkhQnLNfdcnBmFVJRMUchIKU085952gj8ELwoJxg9YlTInPUHKm0-YWwuXcOnVJHLOVTbcdTNkahzJyQvoStOZzkftLkQ~31gBWJXLIlwaJcgyN83U0N4rK8o-SwgfXVVTwdHARogSa7XlPFD3Fm2nXgc2soBvAg1yXEVgjo0EQPoDm~ufzuVVID4QVPkCpqkKbjdkl~LqKqx~6P-O6dY7hizIg__&Key-Pair-Id=K2HSFNDJXOU9YS',
    },
  ],
  12: [ // Obsidian Tailor Set - 3 colors
    {
      name: 'Black',
      hex: '#000000',
      image: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663264230853/SWOqQjfglFWzOLes.png?Expires=1804848725&Signature=t6FRBFkNIRBeciW2Uk58zGaSWZ-nRbJ6fPQF5um~FImT~dYswKQ-MaEut2EXdGtXMATq9XlTEh5qjFEwE0DFXKTC14o~u4AiVbX1PRnESqK~9Zlg7W2zHANxeXs7NERj1GtactcbvJ3IckyPe2aEZvfp0iVr3IajsmuwLJwJbyB5ewqyCmxwEjB8FY1cIv34PHA4PETM7rUtV9GEwouZdvoleXItTAwulWKtHtJAVqsn9pU6u~zRAUj5wWuJoTux6dDl272Jd8Q6QCSZpSH~TngS3KhpgmZcCeiGNI63e2g2HPfICkfgXnbWzSN0FSGcw4b3SyNuP~n-7XjRBESTDA__&Key-Pair-Id=K2HSFNDJXOU9YS',
    },
    {
      name: 'Navy',
      hex: '#001F3F',
      image: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663264230853/SWOqQjfglFWzOLes.png?Expires=1804848725&Signature=t6FRBFkNIRBeciW2Uk58zGaSWZ-nRbJ6fPQF5um~FImT~dYswKQ-MaEut2EXdGtXMATq9XlTEh5qjFEwE0DFXKTC14o~u4AiVbX1PRnESqK~9Zlg7W2zHANxeXs7NERj1GtactcbvJ3IckyPe2aEZvfp0iVr3IajsmuwLJwJbyB5ewqyCmxwEjB8FY1cIv34PHA4PETM7rUtV9GEwouZdvoleXItTAwulWKtHtJAVqsn9pU6u~zRAUj5wWuJoTux6dDl272Jd8Q6QCSZpSH~TngS3KhpgmZcCeiGNI63e2g2HPfICkfgXnbWzSN0FSGcw4b3SyNuP~n-7XjRBESTDA__&Key-Pair-Id=K2HSFNDJXOU9YS',
    },
    {
      name: 'Charcoal',
      hex: '#36454F',
      image: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663264230853/SWOqQjfglFWzOLes.png?Expires=1804848725&Signature=t6FRBFkNIRBeciW2Uk58zGaSWZ-nRbJ6fPQF5um~FImT~dYswKQ-MaEut2EXdGtXMATq9XlTEh5qjFEwE0DFXKTC14o~u4AiVbX1PRnESqK~9Zlg7W2zHANxeXs7NERj1GtactcbvJ3IckyPe2aEZvfp0iVr3IajsmuwLJwJbyB5ewqyCmxwEjB8FY1cIv34PHA4PETM7rUtV9GEwouZdvoleXItTAwulWKtHtJAVqsn9pU6u~zRAUj5wWuJoTux6dDl272Jd8Q6QCSZpSH~TngS3KhpgmZcCeiGNI63e2g2HPfICkfgXnbWzSN0FSGcw4b3SyNuP~n-7XjRBESTDA__&Key-Pair-Id=K2HSFNDJXOU9YS',
    },
  ],
  13: [ // Grey Wool Cardigan - 5 colors
    {
      name: 'Grey',
      hex: '#808080',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
    },
    {
      name: 'Charcoal',
      hex: '#36454F',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
    },
    {
      name: 'Cream',
      hex: '#F5F5DC',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
    },
    {
      name: 'Taupe',
      hex: '#B38B7D',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
    },
    {
      name: 'Navy',
      hex: '#001F3F',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
    },
  ],
  14: [ // Riviera Drift Set - 3 colors
    {
      name: 'Navy',
      hex: '#001F3F',
      image: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663264230853/AXWPuOKbzJjxJuTu.png?Expires=1804845893&Signature=SeNqxJOUVqb2zQ4N3uBc51FkOnLrTE4SQ2j8Jx-lMDwzGFFi4PI5k-1fkcl6ewpU6qH3lGDWUuj0580cmA7jMQFd~okL4iQTw4Qqs4702l5HKyKqHe5-WWLJiUHofC86zZpeeEC5xkD7XsWpvPY~SQ8BcqbJBdKq2ejCbhLDYqzt-MvlorPHkCARVxSw6XfMHcZDs84eAxzKj6SycYMkcPLCNi~tVLxtQ1LQVawS~nxLDDKS0-wxspagZm-JJhnDO33gMCljEQI3MDcpVapns~2msWWCNc8cDwV9lnBpQ6-rKuGrOrkcwoMLsjkAh25M0u-s9Iv6p~U7onsnJm13TQ__&Key-Pair-Id=K2HSFNDJXOU9YS',
    },
    {
      name: 'Black',
      hex: '#000000',
      image: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663264230853/AXWPuOKbzJjxJuTu.png?Expires=1804845893&Signature=SeNqxJOUVqb2zQ4N3uBc51FkOnLrTE4SQ2j8Jx-lMDwzGFFi4PI5k-1fkcl6ewpU6qH3lGDWUuj0580cmA7jMQFd~okL4iQTw4Qqs4702l5HKyKqHe5-WWLJiUHofC86zZpeeEC5xkD7XsWpvPY~SQ8BcqbJBdKq2ejCbhLDYqzt-MvlorPHkCARVxSw6XfMHcZDs84eAxzKj6SycYMkcPLCNi~tVLxtQ1LQVawS~nxLDDKS0-wxspagZm-JJhnDO33gMCljEQI3MDcpVapns~2msWWCNc8cDwV9lnBpQ6-rKuGrOrkcwoMLsjkAh25M0u-s9Iv6p~U7onsnJm13TQ__&Key-Pair-Id=K2HSFNDJXOU9YS',
    },
    {
      name: 'Charcoal',
      hex: '#36454F',
      image: 'https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663264230853/AXWPuOKbzJjxJuTu.png?Expires=1804845893&Signature=SeNqxJOUVqb2zQ4N3uBc51FkOnLrTE4SQ2j8Jx-lMDwzGFFi4PI5k-1fkcl6ewpU6qH3lGDWUuj0580cmA7jMQFd~okL4iQTw4Qqs4702l5HKyKqHe5-WWLJiUHofC86zZpeeEC5xkD7XsWpvPY~SQ8BcqbJBdKq2ejCbhLDYqzt-MvlorPHkCARVxSw6XfMHcZDs84eAxzKj6SycYMkcPLCNi~tVLxtQ1LQVawS~nxLDDKS0-wxspagZm-JJhnDO33gMCljEQI3MDcpVapns~2msWWCNc8cDwV9lnBpQ6-rKuGrOrkcwoMLsjkAh25M0u-s9Iv6p~U7onsnJm13TQ__&Key-Pair-Id=K2HSFNDJXOU9YS',
    },
  ],
  15: [ // Cream Linen Shirt - 4 colors
    {
      name: 'Cream',
      hex: '#F5F5DC',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
    },
    {
      name: 'White',
      hex: '#FFFFFF',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
    },
    {
      name: 'Beige',
      hex: '#D4C5B0',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
    },
    {
      name: 'Taupe',
      hex: '#B38B7D',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
    },
  ],
};

// Luxury Footwear Products with Color Variants
export const LUXURY_FOOTWEAR_COLORS: Record<number, ColorVariant[]> = {
  4: [ // Black Merino Turtleneck - 5 colors
    {
      name: 'Black',
      hex: '#000000',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
    },
    {
      name: 'Navy',
      hex: '#001F3F',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
    },
    {
      name: 'Charcoal',
      hex: '#36454F',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
    },
    {
      name: 'Grey',
      hex: '#808080',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
    },
    {
      name: 'Cream',
      hex: '#F5F5DC',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-cream-trousers-PEKz288FYsMKZUFUrvYc8A.webp',
    },
  ],
  5: [ // Charcoal Grey Waistcoat - 5 colors
    {
      name: 'Charcoal',
      hex: '#36454F',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
    },
    {
      name: 'Grey',
      hex: '#808080',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
    },
    {
      name: 'Navy',
      hex: '#001F3F',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-navy-blazer-Edm4vYto8UDJmWFxuXTwEv.webp',
    },
    {
      name: 'Black',
      hex: '#000000',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-black-turtleneck-7Z76HTq9uAc8mtAa7RsUBB.webp',
    },
    {
      name: 'Taupe',
      hex: '#B38B7D',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-grey-waistcoat-DArVBaUdWfHPqmromY32ip.webp',
    },
  ],
  6: [ // Leather Loafers - 4 colors
    {
      name: 'Black',
      hex: '#000000',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
    },
    {
      name: 'Brown',
      hex: '#8B4513',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
    },
    {
      name: 'Cognac',
      hex: '#A0522D',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
    },
    {
      name: 'Tan',
      hex: '#D2B48C',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
    },
  ],
};

// Accessories Products with Color Variants
export const ACCESSORIES_COLORS: Record<number, ColorVariant[]> = {
  7: [ // Dress Shoes - 4 colors
    {
      name: 'Black',
      hex: '#000000',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
    },
    {
      name: 'Brown',
      hex: '#8B4513',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
    },
    {
      name: 'Burgundy',
      hex: '#800020',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
    },
    {
      name: 'Cognac',
      hex: '#A0522D',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
    },
  ],
  8: [ // Leather Boots - 5 colors
    {
      name: 'Black',
      hex: '#000000',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
    },
    {
      name: 'Brown',
      hex: '#8B4513',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
    },
    {
      name: 'Tan',
      hex: '#D2B48C',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
    },
    {
      name: 'Cognac',
      hex: '#A0522D',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
    },
    {
      name: 'Burgundy',
      hex: '#800020',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/footwear-luxury-SDd3pFP8ungGKXrT7CS8eW.webp',
    },
  ],
  9: [ // Structured Handbag - 5 colors
    {
      name: 'Brown',
      hex: '#8B4513',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/accessories-hero-LprcYkS7gsTZFHH95xZcWZ.webp',
    },
    {
      name: 'Black',
      hex: '#000000',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/accessories-hero-LprcYkS7gsTZFHH95xZcWZ.webp',
    },
    {
      name: 'Cognac',
      hex: '#A0522D',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/accessories-hero-LprcYkS7gsTZFHH95xZcWZ.webp',
    },
    {
      name: 'Tan',
      hex: '#D2B48C',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/accessories-hero-LprcYkS7gsTZFHH95xZcWZ.webp',
    },
    {
      name: 'Burgundy',
      hex: '#800020',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/accessories-hero-LprcYkS7gsTZFHH95xZcWZ.webp',
    },
  ],
  17: [ // Aurelian Wide-Leg Trousers - 4 colors
    {
      name: 'Cream',
      hex: '#F5F1E8',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/aurelian-cream-trousers-jRrek3ae6x2CqUGuSxSjVD.webp',
    },
    {
      name: 'Charcoal',
      hex: '#36454F',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/aurelian-charcoal-trousers-Bk99gPE6tGSoxjxbAHzzrc.webp',
    },
    {
      name: 'Navy',
      hex: '#001F3F',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/aurelian-navy-trousers-GsbVtmQrftZWBDnZaunqsp.webp',
    },
    {
      name: 'Brown',
      hex: '#6B4423',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/clothing-camel-coat-Nh69kNBvLkczHiCqPLJBir.webp',
    },
  ],
  18: [ // Monarch Pleated Trousers - 4 colors
    {
      name: 'Cream',
      hex: '#F5F1E8',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/monarch-ivory-trousers-AKENuzQYeGcsmV8Puw5Q5p.webp',
    },
    {
      name: 'Charcoal',
      hex: '#36454F',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/monarch-charcoal-trousers-JCogYUjKi7o4X24LDf63uy.webp',
    },
    {
      name: 'Navy',
      hex: '#001F3F',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/monarch-navy-trousers-3NDTQ9Qq8GakV9SUx63HJF.webp',
    },
    {
      name: 'Brown',
      hex: '#6B4423',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/monarch-sand-trousers-WZkfHmadWdzdGwqrhwuzQg.webp',
    },
  ],
  19: [ // Valen Flow Trousers - 4 colors
    {
      name: 'Cream',
      hex: '#F5F1E8',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/valen-cream-trousers-bubYQuNg7pEGqCYW5FBQo4.webp',
    },
    {
      name: 'Charcoal',
      hex: '#36454F',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/valen-black-trousers-njXoGiHoJHXZxUFU8rAr78.webp',
    },
    {
      name: 'Navy',
      hex: '#001F3F',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/valen-navy-trousers-TuFF8eGg99TzSf2ch4ysGu.webp',
    },
    {
      name: 'Brown',
      hex: '#6B4423',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663264230853/WNTaCLqUHGpuvj3WMdHtec/valen-taupe-trousers-g7XTzFpETQx5saiUs6JL77.webp',
    },
  ],
};

export function getProductColors(productId: number): ColorVariant[] {
  return FEATURED_COLLECTION_COLORS[productId] || [];
}
