export type Options = {
  id: number;
  iconName: string;
  iconType:
    | 'MaterialCommunityIcons'
    | 'AntDesign'
    | 'MaterialIcons'
    | 'Ionicons'
    | 'FontAwesome5';
  title: string;
  navigateTo: string;
};
export const AccountOptions: Array<Options> = [
  {
    id: 1,
    iconName: 'location-pin',
    iconType: 'MaterialIcons',
    title: 'Saved Address',
    navigateTo: 'SavedAddress',
  },
  {
    id: 2,
    iconName: 'wallet',
    iconType: 'MaterialCommunityIcons',
    title: 'Payment Methods',
    navigateTo: 'PaymentMethod',
  },
  {
    id: 3,
    iconName: 'eye',
    iconType: 'AntDesign',
    title: 'App Appearance',
    navigateTo: 'Appearance',
  },
  {
    id: 4,
    iconName: 'shield-checkmark-sharp',
    iconType: 'Ionicons',
    title: 'Privacy Policy',
    navigateTo: 'Privacy Policy',
  },
  // {
  //   id: 5,
  //   iconName: 'staro',
  //   iconType: 'AntDesign',
  //   title: 'Rate us',
  //   navigateTo: 'RateUs'
  // },
  // {
  //   id: 6,
  //   iconName: 'logout',
  //   iconType: 'MaterialIcons',
  //   title: 'Logout',
  //   navigateTo: ''
  // },
];
