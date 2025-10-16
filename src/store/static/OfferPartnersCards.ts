export const partners = [
  {
    'id': 0,
    'title': 'BitLabs Offers',
    'image': '/images/partners/bitlabs-offers-logo.svg',
    'rating': 5,
    'bonus': 0,
    'linkHref': '/dashboard/bitlab',
    'partnerUrl': 'https://web.bitlabs.ai/?uid=[userID]&token=454ab819-a0a2-4c93-9bc5-7b7cf6328d8f',
  },
  {
    'id': 1,
    'title': 'Notik',
    'image': '/images/partners/notik_logo.png',
    'rating': 5,
    'bonus': 0,
    'linkHref': '/dashboard/notik',
    'partnerUrl': `https://notik.me/coins?api_key=${process.env.NEXT_PUBLIC_NOTIK_API_KEY}&pub_id=${process.env.NEXT_PUBLIC_NOTIK_PUB_ID}&app_id=${process.env.NEXT_PUBLIC_NOTIK_APP_ID}&user_id=[userID]`,
  },
];