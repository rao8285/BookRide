import moment from 'moment';
import {ButtonProps} from '../../components/Utilities/AppButton';
import {AppIconTypes} from '../../components/Utilities/AppIcon';
import IMAGES from '../../components/IMAGES';
import {ImageRequireSource, ImageURISource} from 'react-native';

const Common = {
  onPress: () => {},
  w: 'auto',
  padH: 20,
};
const DATA: Array<ButtonProps | any> = [
  {id: 1, titleText: 'Ongoing', ...Common},
  {id: 2, titleText: 'Scheduled', ...Common},
  {id: 3, titleText: 'Completed', ...Common},
  {id: 4, titleText: 'Cancelled', ...Common},
  {id: 5, titleText: 'TopUp', ...Common},
];

export type Type = {
  id: number;
  name: string;
  time: number;
  Passengers: number;
  price: number;
  image: ImageRequireSource | ImageURISource;
};
const RideTypes: Array<Type> = [
  {
    id: 1,
    name: 'Hatchback',
    time: 4,
    Passengers: 4,
    price: 500,
    image: IMAGES.HatchBack,
  },
  {
    id: 2,
    name: 'Sedan',
    time: 5,
    Passengers: 4,
    price: 600,
    image: IMAGES.Sedan,
  },
  {id: 3, name: 'SUV', time: 10, Passengers: 7, price: 900, image: IMAGES.SUV},
  {
    id: 4,
    name: 'Auto',
    time: 2,
    Passengers: 3,
    price: 200,
    image: IMAGES.Auto,
  },
  {
    id: 5,
    name: 'Scooty',
    time: 1,
    Passengers: 1,
    price: 100,
    image: IMAGES.Scooty,
  },
];

export type ScheduleType = {
  id: number;
  name: string;
  pickup: string;
  arrivalDate: string;
  arrivalTime: string;
  price: number;
  paymentType: 'UPI' | 'GoRideWallet' | 'Card';
  iconDetails: AppIconTypes;
  type: 'TopUp' | 'Scheduled' | 'Completed' | 'Cancelled';
  transactionID: number;
  bookingID: number;
};

const Scheduled: Array<ScheduleType> = [
  {
    id: 1,
    name: 'India Gate',
    pickup: moment().format('llll'),
    arrivalTime: moment().add(1, 'hour').format('hh:mm a'),
    arrivalDate: moment().format('MMM DD'),
    paymentType: 'UPI',
    price: 250,
    iconDetails: {
      name: 'plus',
      size: 20,
      type: 'MaterialCommunityIcons',
    },
    type: 'TopUp',
    transactionID: 123456,
    bookingID: 123,
  },
  {
    id: 2,
    name: 'Jaipur',
    pickup: moment().add(5, 'days').add(10, 'hours').format('llll'),
    arrivalTime: moment().add(5, 'days').add(10, 'hours').format('hh:mm a'),
    arrivalDate: moment().add(5, 'days').format('MMM DD'),
    paymentType: 'Card',
    price: 2000,
    iconDetails: {
      name: 'car',
      size: 20,
      type: 'AntDesign',
    },
    type: 'Completed',
    transactionID: 123456,
    bookingID: 123,
  },
  {
    id: 3,
    name: 'Faridabad',
    pickup: moment().format('llll'),
    arrivalTime: moment().add(1, 'hour').format('hh:mm a'),
    arrivalDate: moment().format('MMM DD'),
    paymentType: 'UPI',
    price: 150,
    iconDetails: {
      name: 'bike',
      size: 20,
      type: 'MaterialCommunityIcons',
    },
    type: 'Completed',
    transactionID: 123456,
    bookingID: 123,
  },
  {
    id: 4,
    name: 'India Gate',
    pickup: moment().format('llll'),
    arrivalTime: moment().add(1, 'hour').format('hh:mm a'),
    arrivalDate: moment().format('MMM DD'),
    paymentType: 'GoRideWallet',
    price: 250,
    iconDetails: {
      name: 'bike',
      size: 20,
      type: 'MaterialCommunityIcons',
    },
    type: 'Completed',
    transactionID: 123456,
    bookingID: 123,
  },
  {
    id: 5,
    name: 'Jaipur',
    pickup: moment().add(5, 'days').add(10, 'hours').format('llll'),
    arrivalTime: moment().add(5, 'days').add(10, 'hours').format('hh:mm a'),
    arrivalDate: moment().add(5, 'days').format('MMM DD'),
    paymentType: 'Card',
    price: 2000,
    iconDetails: {
      name: 'car',
      size: 20,
      type: 'AntDesign',
    },
    type: 'Completed',
    transactionID: 123456,
    bookingID: 123,
  },
  {
    id: 6,
    name: 'Faridabad',
    pickup: moment().format('llll'),
    arrivalTime: moment().add(1, 'hour').format('hh:mm a'),
    arrivalDate: moment().format('MMM DD'),
    paymentType: 'UPI',
    price: 150,
    iconDetails: {
      name: 'bike',
      size: 20,
      type: 'MaterialCommunityIcons',
    },
    type: 'Scheduled',
    transactionID: 123456,
    bookingID: 123,
  },
  {
    id: 7,
    name: 'India Gate',
    pickup: moment().format('llll'),
    arrivalTime: moment().add(1, 'hour').format('hh:mm a'),
    arrivalDate: moment().format('MMM DD'),
    paymentType: 'GoRideWallet',
    price: 250,
    iconDetails: {
      name: 'bike',
      size: 20,
      type: 'MaterialCommunityIcons',
    },
    type: 'Completed',
    transactionID: 123456,
    bookingID: 123,
  },
  {
    id: 8,
    name: 'Jaipur',
    pickup: moment().add(5, 'days').add(10, 'hours').format('llll'),
    arrivalTime: moment().add(5, 'days').add(10, 'hours').format('hh:mm a'),
    arrivalDate: moment().add(5, 'days').format('MMM DD'),
    paymentType: 'Card',
    price: 2000,
    iconDetails: {
      name: 'car',
      size: 20,
      type: 'AntDesign',
    },
    type: 'Scheduled',
    transactionID: 123456,
    bookingID: 123,
  },
  {
    id: 9,
    name: 'Faridabad',
    pickup: moment().format('llll'),
    arrivalTime: moment().add(1, 'hour').format('hh:mm a'),
    arrivalDate: moment().format('MMM DD'),
    paymentType: 'UPI',
    price: 150,
    iconDetails: {
      name: 'bike',
      size: 20,
      type: 'MaterialCommunityIcons',
    },
    type: 'Completed',
    transactionID: 123456,
    bookingID: 123,
  },
  {
    id: 10,
    name: 'India Gate',
    pickup: moment().format('llll'),
    arrivalTime: moment().add(1, 'hour').format('hh:mm a'),
    arrivalDate: moment().format('MMM DD'),
    paymentType: 'GoRideWallet',
    price: 250,
    iconDetails: {
      name: 'bike',
      size: 20,
      type: 'MaterialCommunityIcons',
    },
    type: 'Cancelled',
    transactionID: 123456,
    bookingID: 123,
  },
  {
    id: 11,
    name: 'Jaipur',
    pickup: moment().add(5, 'days').add(10, 'hours').format('llll'),
    arrivalTime: moment().add(5, 'days').add(10, 'hours').format('hh:mm a'),
    arrivalDate: moment().add(5, 'days').format('MMM DD'),
    paymentType: 'Card',
    price: 2000,
    iconDetails: {
      name: 'car',
      size: 20,
      type: 'AntDesign',
    },
    type: 'Scheduled',
    transactionID: 123456,
    bookingID: 123,
  },
  {
    id: 12,
    name: 'Faridabad',
    pickup: moment().format('llll'),
    arrivalTime: moment().add(1, 'hour').format('hh:mm a'),
    arrivalDate: moment().format('MMM DD'),
    paymentType: 'UPI',
    price: 150,
    iconDetails: {
      name: 'bike',
      size: 20,
      type: 'MaterialCommunityIcons',
    },
    type: 'Cancelled',
    transactionID: 123456,
    bookingID: 123,
  },
];

const Riders = ['HatchBack', 'Sedan', 'SUV', 'Auto', 'Scooty'];

const Booked = [
  {
    riderName: 'Rohan Sharma',
    vehicleType: 'HatchBack',
    rating: 4.5,
    phoneNumber: '+91-9876543210',
    image: 'https://randomuser.me/api/portraits/men/1.jpg',
    vehicle: {
      vehicleName: 'Maruti Suzuki Baleno',
      vehicleNumber: 'DL01AB1234',
    },
  },
  {
    riderName: 'Ananya Gupta',
    vehicleType: 'Sedan',
    rating: 4.8,
    phoneNumber: '+91-8765432109',
    image: 'https://randomuser.me/api/portraits/women/2.jpg',
    vehicle: {
      vehicleName: 'Honda City',
      vehicleNumber: 'MH02CD5678',
    },
  },
  {
    riderName: 'Rajesh Kumar',
    vehicleType: 'SUV',
    rating: 4.7,
    phoneNumber: '+91-9123456780',
    image: 'https://randomuser.me/api/portraits/men/3.jpg',
    vehicle: {
      vehicleName: 'Tata Safari',
      vehicleNumber: 'KA03EF9012',
    },
  },
  {
    riderName: 'Priya Iyer',
    vehicleType: 'Auto',
    rating: 4.3,
    phoneNumber: '+91-9212345678',
    image: 'https://randomuser.me/api/portraits/women/4.jpg',
    vehicle: {
      vehicleName: 'Bajaj RE',
      vehicleNumber: 'TN10GH3456',
    },
  },
  {
    riderName: 'Vikram Singh',
    vehicleType: 'Scooty',
    rating: 4.2,
    phoneNumber: '+91-9812345678',
    image: 'https://randomuser.me/api/portraits/men/5.jpg',
    vehicle: {
      vehicleName: 'Honda Activa',
      vehicleNumber: 'RJ14IJ7890',
    },
  },
  {
    riderName: 'Sneha Verma',
    vehicleType: 'HatchBack',
    rating: 4.6,
    phoneNumber: '+91-9887654321',
    image: 'https://randomuser.me/api/portraits/women/6.jpg',
    vehicle: {
      vehicleName: 'Hyundai i10',
      vehicleNumber: 'UP32KL5678',
    },
  },
  {
    riderName: 'Arjun Patel',
    vehicleType: 'SUV',
    rating: 4.9,
    phoneNumber: '+91-9234567890',
    image: 'https://randomuser.me/api/portraits/men/7.jpg',
    vehicle: {
      vehicleName: 'Mahindra XUV500',
      vehicleNumber: 'GJ01MN1234',
    },
  },
];

export default {DATA, Scheduled, RideTypes, Riders, Booked};
