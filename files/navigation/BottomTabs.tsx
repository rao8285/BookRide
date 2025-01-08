import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Home from '../screens/Home/Home';
import RiderHome from '../screens/RiderHome/Home';
import Activity from '../screens/Activity/Activity';
import Account from '../screens/Account/Account';
import AppIcon from '../components/Utilities/AppIcon';
import useAppTheme from '../components/Hooks/useAppTheme';
import {COLORS} from '../constants';
import AppText from '../components/Utilities/AppText';
import {useSelector} from 'react-redux';
import {USER_TYPES} from '../components/Usertype';

const BottomTabs = () => {
  const Tab = createBottomTabNavigator();
  const {APP_THEME, BACKGROUND_THEME} = useAppTheme();

  const userType = useSelector((state: any) => state.userType);
  // Reusable function to generate screen options
  const getScreenOptions = (iconName: string, iconType: any) => ({
    tabBarLabelStyle: {color: APP_THEME},
    tabBarIcon: ({focused, size}: any) => (
      <AppIcon
        name={iconName}
        size={size-2}
        type={iconType}
        color={focused ? APP_THEME : COLORS.LIGHT_GREY}
        style={{marginTop: -2}}
      />
    ),
  });

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {backgroundColor: BACKGROUND_THEME},
        tabBarLabel({children, color, focused}) {
          return (
            <AppText
              type="normal"
              value={children}
              color={focused ? APP_THEME : COLORS.LIGHT_GREY}
              fontSize={12}
              marginTop={-5}
            />
          );
        },
        animation: 'shift',
      }}>
      {userType == USER_TYPES.CUSTOMER ? (
        <>
          <Tab.Screen
            name="Home"
            component={Home}
            options={getScreenOptions('home-outline', 'Ionicons')}
          />
          <Tab.Screen
            name="Activity"
            component={Activity}
            options={getScreenOptions('filetext1', 'AntDesign')}
          />
        </>
      ) : (
        <Tab.Screen
          name="RiderHome"
          component={RiderHome}
          options={{
            tabBarLabel({children, color, focused}) {
              return (
                <AppText
                  type="normal"
                  value={'Home'}
                  color={focused ? APP_THEME : COLORS.LIGHT_GREY}
                  fontSize={12}
                  marginTop={-5}
                />
              );
            },
            tabBarIcon: ({focused, size}: any) => (
              <AppIcon
                name={'home-outline'}
                size={size}
                type={'Ionicons'}
                color={focused ? APP_THEME : COLORS.LIGHT_GREY}
                style={{marginTop: -5}}
              />
            ),
          }}
        />
      )}
      <Tab.Screen
        name="Account"
        component={Account}
        options={getScreenOptions('user', 'AntDesign')}
      />
    </Tab.Navigator>
  );
};

export default BottomTabs;
